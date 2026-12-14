const { ARTIFACT_ID, GH_TOKEN, GITHUB_API_URL, GITHUB_REPOSITORY, GITHUB_RUN_ID } = process.env;
if (![ARTIFACT_ID, GH_TOKEN, GITHUB_API_URL, GITHUB_REPOSITORY, GITHUB_RUN_ID].every(Boolean)
  || !/^\d+$/u.test(ARTIFACT_ID) || !/^\d+$/u.test(GITHUB_RUN_ID)
  || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/u.test(GITHUB_REPOSITORY)) {
  throw new Error("The Pages artifact and workflow run binding must be present and valid.");
}
const endpoint = new URL(`repos/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}/artifacts?per_page=100`, `${GITHUB_API_URL.replace(/\/+$/u, "")}/`);
const headers = { Authorization: `Bearer ${GH_TOKEN}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
const deadline = Date.now() + 60_000;
let attempts = 0, visible = false;

while (Date.now() < deadline) {
  attempts += 1;
  try {
    const response = await fetch(endpoint, { headers, signal: AbortSignal.timeout(Math.min(5_000, deadline - Date.now())) });
    if (!response.ok) throw new Error(`Artifact listing returned HTTP ${response.status}.`);
    const { artifacts } = await response.json();
    if (!Array.isArray(artifacts)) throw new Error("Artifact listing response is malformed.");
    visible = artifacts.some((artifact) => String(artifact.id) === ARTIFACT_ID
      && artifact.name === "github-pages" && artifact.expired === false);
  } catch (error) {
    if (!new Set(["AbortError", "TimeoutError"]).has(error?.name)) throw error;
  }
  if (visible) break;
  const remaining = deadline - Date.now();
  if (remaining > 0) await new Promise((resolve) => setTimeout(resolve, Math.min(5_000, remaining)));
}

if (!visible) throw new Error("Exact Pages artifact metadata did not appear within 60 seconds.");
console.log(`Exact Pages artifact ${ARTIFACT_ID} is visible after ${attempts} check(s).`);
