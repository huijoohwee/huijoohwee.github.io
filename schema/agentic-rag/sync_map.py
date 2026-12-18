from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path
from typing import Any, Iterable, Literal, TypedDict


class GraphNodeProperties(TypedDict, total=False):
    repo: str
    relPath: str
    surface: str


class GraphNode(TypedDict, total=False):
    __annotations__ = {
        "@id": str,
        "@type": str,
        "labels": list[str],
        "name": list[str],
        "properties": GraphNodeProperties,
        "documentPath": str,
        "language": str,
        "chunk_text": str,
    }


class GraphEdge(TypedDict, total=False):
    __annotations__ = {
        "@id": str,
        "@type": str,
        "source": str,
        "target": str,
        "label": str,
    }


JsonObject = dict[str, Any]
GraphItem = JsonObject


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(prog="sync_map.py", add_help=True)
    parser.add_argument("--docs-dir", help="Scan an explicit directory instead of Graph's committed documents")
    parser.add_argument("--map-file", type=str, default=None)
    parser.add_argument(
        "--mode",
        type=str,
        choices=["write", "check"],
        default="write",
    )
    return parser.parse_args(argv)


def find_github_root(start: Path) -> Path:
    result = subprocess.run(
        ["git", "-C", str(start), "rev-parse", "--path-format=absolute", "--git-common-dir"],
        capture_output=True,
        check=False,
        text=True,
    )
    if result.returncode == 0:
        common_dir = Path(result.stdout.strip()).resolve()
        if common_dir.name == ".git":
            return common_dir.parent.parent
    return start.parents[len(start.parents) - 1]


def resolve_default_docs_dir(github_root: Path) -> Path:
    agentic_graph_checkout = github_root / "agentic-graph"
    if not agentic_graph_checkout.exists():
        candidates: list[Path] = []
        for candidate in github_root.iterdir():
            if not candidate.is_dir():
                continue
            remote = subprocess.run(
                ["git", "-C", str(candidate), "remote", "get-url", "origin"],
                capture_output=True,
                check=False,
                text=True,
            )
            if remote.returncode == 0 and remote.stdout.strip().endswith("/agentic-graph.git"):
                candidates.append(candidate)
        if len(candidates) != 1:
            raise RuntimeError("expected exactly one local checkout for the agentic-graph remote")
        agentic_graph_checkout = candidates[0]
    result = subprocess.run(
        ["git", "-C", str(agentic_graph_checkout), "worktree", "list", "--porcelain"],
        capture_output=True,
        check=False,
        text=True,
    )
    if result.returncode != 0:
        return agentic_graph_checkout / "docs" / "documents"

    main_worktrees: list[Path] = []
    for block in result.stdout.strip().split("\n\n"):
        fields = block.splitlines()
        path_line = next((line for line in fields if line.startswith("worktree ")), "")
        branch_line = next((line for line in fields if line.startswith("branch ")), "")
        if path_line and branch_line == "branch refs/heads/main":
            main_worktrees.append(Path(path_line.removeprefix("worktree ")))

    if len(main_worktrees) > 1:
        raise RuntimeError("multiple registered Agentic Graph main worktrees")
    if len(main_worktrees) == 1:
        return main_worktrees[0] / "docs" / "documents"

    # Detached CI clones have no checked-out main branch, so keep the sibling
    # checkout fallback when there is no registered canonical main worktree.
    return agentic_graph_checkout / "docs" / "documents"


def detect_language_from_path(path_fragment: str) -> Literal["en-us", "zh-cn"]:
    lowered = path_fragment.lower()
    if ".zh-cn." in lowered or lowered.endswith(".zh-cn.md") or lowered.endswith(".zh-cn.json"):
        return "zh-cn"
    if ".en-us." in lowered or lowered.endswith(".en-us.md") or lowered.endswith(".en-us.json"):
        return "en-us"
    return "en-us"


def dump_json(obj: JsonObject) -> str:
    return json.dumps(obj, ensure_ascii=False, indent=2) + "\n"


def is_edge(item: GraphItem) -> bool:
    return item.get("@type") == "kg:Edge"


def is_node(item: GraphItem) -> bool:
    return item.get("@type") == "kg:Node"


def is_agentic_graph_document_node(item: GraphItem) -> bool:
    if not is_node(item):
        return False
    properties = item.get("properties")
    if not isinstance(properties, dict):
        return False
    if properties.get("repo") != "agentic-graph":
        return False
    labels = item.get("labels")
    return isinstance(labels, list) and "Document" in labels


def is_schema_surface_node(item: GraphItem) -> bool:
    if not is_node(item):
        return False
    labels = item.get("labels")
    if isinstance(labels, list) and "SchemaSurface" in labels:
        return True
    properties = item.get("properties")
    if isinstance(properties, dict) and properties.get("repo") == "huijoohwee.github.io":
        return True
    return False


def safe_list_str(value: Any) -> list[str] | None:
    if not isinstance(value, list):
        return None
    if not all(isinstance(element, str) for element in value):
        return None
    return value


def normalize_doc_rel_path(path_value: str) -> str:
    normalized = path_value.replace("\\", "/").lstrip("./")
    prefix = "docs/documents/"
    if normalized.startswith(prefix):
        return normalized[len(prefix) :]
    return normalized


def get_node_doc_rel_path(node: GraphItem) -> str | None:
    name = safe_list_str(node.get("name"))
    if name and len(name) == 1:
        return normalize_doc_rel_path(name[0])
    document_path = node.get("documentPath")
    if isinstance(document_path, str):
        return normalize_doc_rel_path(document_path)
    properties = node.get("properties")
    if isinstance(properties, dict):
        rel_path = properties.get("relPath")
        if isinstance(rel_path, str):
            return normalize_doc_rel_path(rel_path)
    return None


def build_doc_node_id(doc_rel_path: str) -> str:
    if doc_rel_path.endswith(".md"):
        base = doc_rel_path[:-3]
    elif doc_rel_path.endswith(".json"):
        base = doc_rel_path[:-5]
    else:
        base = Path(doc_rel_path).stem
    base = base.replace("/", "--").replace(" ", "-")
    return f"node:agentic-graph:doc:{base}"


def upsert_document_node(existing: GraphItem | None, doc_rel_path: str) -> GraphItem:
    file_rel_path = f"docs/documents/{doc_rel_path}"
    language = detect_language_from_path(doc_rel_path)
    node_id = build_doc_node_id(doc_rel_path)

    if existing is None:
        return {
            "@id": node_id,
            "@type": "kg:Node",
            "labels": ["Document"],
            "name": [doc_rel_path],
            "properties": {"repo": "agentic-graph", "relPath": file_rel_path},
            "documentPath": file_rel_path,
            "language": language,
        }

    updated = dict(existing)
    updated["@id"] = updated.get("@id") if isinstance(updated.get("@id"), str) else node_id
    updated["@type"] = "kg:Node"
    updated["labels"] = ["Document"]
    updated["name"] = [doc_rel_path]
    updated["properties"] = {"repo": "agentic-graph", "relPath": file_rel_path}
    updated["documentPath"] = file_rel_path
    updated["language"] = language
    return updated


def has_retired_status(frontmatter_source: str) -> bool:
    text = frontmatter_source.lstrip("\ufeff")
    if not text.startswith("---\n"):
        return False
    frontmatter_end = text.find("\n---", 4)
    if frontmatter_end < 0:
        return False
    for line in text[4:frontmatter_end].splitlines():
        key, separator, value = line.partition(":")
        if separator and key.strip().lower() == "status":
            return value.strip().strip(chr(34) + chr(39)).lower() == "retired"
    return False


def committed_doc_rel_paths(docs_dir: Path) -> list[str]:
    # Use the selected Graph checkout's HEAD so local drafts and staged additions
    # cannot become references in the public document map.
    tree = subprocess.check_output(
        ["git", "-C", str(docs_dir), "ls-tree", "-rz", "HEAD", "--", "."],
    ).decode("utf-8")
    paths = []
    for entry in tree.split("\0"):
        if not entry:
            continue
        metadata, path = entry.split("\t", 1)
        mode = metadata.split(" ", 1)[0]
        if mode in ("100644", "100755") and path.endswith((".md", ".json")):
            paths.append(path)
    if not paths:
        raise RuntimeError(f"no committed Graph documents found in {docs_dir}")

    repo_root = Path(subprocess.check_output(
        ["git", "-C", str(docs_dir), "rev-parse", "--show-toplevel"],
        text=True,
    ).strip()).resolve()
    docs_rel_root = docs_dir.resolve().relative_to(repo_root)
    retired_result = subprocess.run(
        [
            "git", "-C", str(repo_root), "grep", "-l", "-I", "-E",
            r"""^status:[[:space:]]*(retired|"retired"|'retired')[[:space:]]*$""",
            "HEAD", "--", docs_rel_root.as_posix(),
        ],
        capture_output=True,
        check=False,
        text=True,
    )
    if retired_result.returncode not in (0, 1):
        raise RuntimeError(f"could not read document status from Graph HEAD: {retired_result.stderr.strip()}")
    retired_paths = set()
    for result_path in retired_result.stdout.splitlines():
        path = result_path.split(":", 1)[-1]
        try:
            retired_paths.add(Path(path).relative_to(docs_rel_root).as_posix())
        except ValueError:
            continue
    return sorted(
        path for path in paths
        if path not in retired_paths
    )


def iter_doc_rel_paths(docs_dir: Path) -> list[str]:
    if not docs_dir.is_dir():
        raise FileNotFoundError(f"docs dir not found: {docs_dir}")
    rel_paths = []
    for path in docs_dir.rglob("*"):
        if not path.is_file():
            continue
        if path.name.endswith(".md") or path.name.endswith(".json"):
            if has_retired_status(path.read_text(encoding="utf-8")):
                continue
            rel_paths.append(path.relative_to(docs_dir).as_posix())
    return sorted(rel_paths)


def without_removed_edges(edges: Iterable[GraphItem], removed_node_ids: set[str]) -> list[GraphItem]:
    kept: list[GraphItem] = []
    for edge in edges:
        source = edge.get("source")
        target = edge.get("target")
        if isinstance(source, str) and source in removed_node_ids:
            continue
        if isinstance(target, str) and target in removed_node_ids:
            continue
        kept.append(edge)
    return kept


def sort_edges(edges: list[GraphItem]) -> list[GraphItem]:
    def edge_key(edge: GraphItem) -> tuple[str, str]:
        edge_id = edge.get("@id")
        if not isinstance(edge_id, str):
            edge_id = ""
        label = edge.get("label")
        if not isinstance(label, str):
            label = ""
        return (edge_id, label)

    return sorted(edges, key=edge_key)


def sync_map(map_obj: JsonObject, docs_rel_paths: list[str]) -> tuple[JsonObject, dict[str, Any]]:
    metadata = map_obj.get("metadata")
    if not isinstance(metadata, dict):
        metadata = {}
    metadata["languages"] = ["en-us", "zh-cn"]
    map_obj["metadata"] = metadata

    graph_items = map_obj.get("@graph")
    if not isinstance(graph_items, list):
        graph_items = []

    nodes = [item for item in graph_items if is_node(item)]
    edges = [item for item in graph_items if is_edge(item)]
    other_items = [item for item in graph_items if not is_node(item) and not is_edge(item)]

    schema_nodes: list[GraphItem] = []
    keep_other_nodes: list[GraphItem] = []
    agentic_graph_doc_nodes: list[GraphItem] = []

    for node in nodes:
        if is_schema_surface_node(node):
            schema_nodes.append(node)
        elif is_agentic_graph_document_node(node):
            agentic_graph_doc_nodes.append(node)
        else:
            keep_other_nodes.append(node)

    existing_by_rel_path: dict[str, GraphItem] = {}
    for node in agentic_graph_doc_nodes:
        doc_rel_path = get_node_doc_rel_path(node)
        if doc_rel_path:
            existing_by_rel_path[doc_rel_path] = node

    desired_set = set(docs_rel_paths)
    existing_set = set(existing_by_rel_path.keys())
    to_add = sorted(desired_set - existing_set)
    to_remove = sorted(existing_set - desired_set)
    to_keep = sorted(desired_set & existing_set)

    updated_doc_nodes: list[GraphItem] = []
    for doc_rel_path in to_keep:
        updated_doc_nodes.append(upsert_document_node(existing_by_rel_path.get(doc_rel_path), doc_rel_path))
    for doc_rel_path in to_add:
        updated_doc_nodes.append(upsert_document_node(None, doc_rel_path))

    removed_node_ids: set[str] = set()
    for doc_rel_path in to_remove:
        node = existing_by_rel_path.get(doc_rel_path)
        if node and isinstance(node.get("@id"), str):
            removed_node_ids.add(node["@id"])

    updated_edges = without_removed_edges(edges, removed_node_ids)
    updated_edges = sort_edges(updated_edges)

    updated_graph: list[GraphItem] = []
    updated_graph.extend(schema_nodes)
    updated_graph.extend(keep_other_nodes)
    updated_graph.extend(sorted(updated_doc_nodes, key=lambda n: get_node_doc_rel_path(n) or ""))
    updated_graph.extend(updated_edges)
    updated_graph.extend(other_items)

    map_obj["@graph"] = updated_graph
    stats = {
        "sourceFilesCount": len(docs_rel_paths),
        "existingDocNodesCount": len(existing_set),
        "addedDocNodesCount": len(to_add),
        "removedDocNodesCount": len(to_remove),
        "keptDocNodesCount": len(to_keep),
        "removedNodeIdsCount": len(removed_node_ids),
        "edgesCount": len(updated_edges),
    }
    details = {
        "added": to_add,
        "removed": to_remove,
    }
    return map_obj, {"stats": stats, "details": details}


def main(argv: list[str]) -> int:
    args = parse_args(argv)

    script_path = Path(__file__).resolve()
    agenticrag_dir = script_path.parent
    if args.docs_dir:
        docs_dir = Path(args.docs_dir)
        docs_filenames = iter_doc_rel_paths(docs_dir)
    else:
        docs_dir = resolve_default_docs_dir(find_github_root(agenticrag_dir))
        docs_filenames = committed_doc_rel_paths(docs_dir)
    map_file = Path(args.map_file) if args.map_file else (agenticrag_dir / "agentic-graph-documents-map.graph.jsonld")

    original_text = map_file.read_text(encoding="utf-8")
    map_obj = json.loads(original_text)

    updated_obj, report = sync_map(map_obj, docs_filenames)
    updated_text = dump_json(updated_obj)

    stats = report["stats"]
    details = report["details"]

    print(
        json.dumps(
            {
                "mapFile": str(map_file),
                "docsDir": str(docs_dir),
                **stats,
            },
            ensure_ascii=False,
            indent=2,
        )
    )
    if details["added"]:
        print(json.dumps({"added": details["added"]}, ensure_ascii=False, indent=2))
    if details["removed"]:
        print(json.dumps({"removed": details["removed"]}, ensure_ascii=False, indent=2))

    changed = original_text != updated_text
    if args.mode == "check":
        return 1 if changed else 0

    if changed:
        map_file.write_text(updated_text, encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
