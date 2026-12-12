# Start workflow

Use current metadata for a read-only question. For source edits, identify the owning repository,
the smallest disjoint write set and the check that proves the change. Reuse the existing lane for
that scope. Keep canonical `main` for sync.

From canonical, use the locked package. Run `npm run doctor` for initial setup or drift.
Open a lane with `npm run lane -- <scope> --write=<path[,path...]>`.
For material or coordinated work add `--plan=<repo-relative-path>` and reuse the mission on resume.

Keep the printed ref and base. Edit only in the registered worktree. Install locked dependencies
there with `npm ci --ignore-scripts --no-audit --no-fund` when missing or changed.
Stop on overlapping ownership. Preserve unrelated edits and proceed with independent work.

Continue with [verification and release](./RELEASE-WORKFLOW.md).
