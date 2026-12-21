// Browser access happens only when a host invokes a transfer from a user action.
export async function openSaveFilePickerHandle(suggestedName, options, host = globalThis.window) {
  if (typeof host?.showSaveFilePicker !== 'function') return null;
  try {
    return await host.showSaveFilePicker({ suggestedName, types: [options] });
  } catch (error) {
    return error?.name === 'AbortError' ? '' : null;
  }
}

async function writeBlob(handle, blob) {
  const stream = await handle.createWritable();
  try {
    await stream.write(blob);
    await stream.close();
  } catch (error) {
    try { await stream.abort?.(); } catch { /* Retain the original write failure. */ }
    throw error;
  }
}

export async function writeBlobToFileHandle(handle, blob) {
  try { await writeBlob(handle, blob); return true; } catch { return false; }
}

export async function saveBlobWithPicker(blob, suggestedName, options, host) {
  const handle = await openSaveFilePickerHandle(suggestedName, options, host);
  if (!handle) return handle;
  try {
    await writeBlob(handle, blob);
    return handle.name || suggestedName;
  } catch (error) {
    return error?.name === 'AbortError' ? '' : null;
  }
}

async function readJsonResponse(res) {
  try {
    return await res.json();
  } catch {
    return null;
  }
}

function readErrorResponse(status, json) {
  if (json && typeof json.error === 'string' && json.error.trim()) return json.error.trim();
  return `HTTP ${status}`;
}

async function readWorkspaceJsonResponse(res) {
  const json = await readJsonResponse(res);
  if (!res.ok) return { ok: false, error: readErrorResponse(res.status, json) };
  if (!json || typeof json !== 'object' || Array.isArray(json)) {
    return { ok: false, error: 'Invalid JSON response' };
  }
  return json;
}

function normalizeHeaderText(value) {
  return String(value || '').replace(/[\r\n]+/gu, ' ').trim();
}

export function encodeHeaderText(value) {
  const normalized = normalizeHeaderText(value);
  if (!normalized) return '';
  try {
    return /^[\u0009\u0020-\u007e\u00a0-\u00ff]*$/u.test(normalized)
      ? normalized
      : encodeURIComponent(normalized);
  } catch {
    return encodeURIComponent(normalized);
  }
}

function normalizeOutputDirRel(value, fallback = '') {
  const outputDirRel = String(value || '').trim();
  return outputDirRel || fallback;
}

export async function listWorkspaceDocuments({ docsEndpoint, outputDirRel, fetchImpl = globalThis.fetch }) {
  const resolvedFetch = typeof fetchImpl === 'function' ? fetchImpl : globalThis.fetch;
  if (typeof resolvedFetch !== 'function') throw new TypeError('Workspace document listing requires fetch.');
  const qs = new URLSearchParams();
  const normalized = normalizeOutputDirRel(outputDirRel);
  if (normalized) qs.set('outputDirRel', normalized);
  const target = qs.size > 0 ? `${docsEndpoint}?${qs.toString()}` : String(docsEndpoint || '');
  const res = await resolvedFetch(target, { headers: { Accept: 'application/json' } });
  return readWorkspaceJsonResponse(res);
}

export async function importWorkspaceBinary({
  file,
  importEndpoint,
  outputDirRel,
  fetchImpl = globalThis.fetch,
  contentType = 'application/octet-stream',
  fileNameHeader = 'X-Import-Filename',
}) {
  const resolvedFetch = typeof fetchImpl === 'function' ? fetchImpl : globalThis.fetch;
  if (typeof resolvedFetch !== 'function') throw new TypeError('Workspace binary import requires fetch.');
  const qs = new URLSearchParams();
  const normalized = normalizeOutputDirRel(outputDirRel);
  if (normalized) qs.set('outputDirRel', normalized);
  const target = qs.size > 0 ? `${importEndpoint}?${qs.toString()}` : String(importEndpoint || '');
  const body = await file.arrayBuffer();
  const res = await resolvedFetch(target, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': contentType,
      [fileNameHeader]: encodeHeaderText(file?.name || ''),
    },
    body,
  });
  return readWorkspaceJsonResponse(res);
}

export async function fetchWorkspaceDocument({
  docId,
  docEndpoint,
  outputDirRel,
  signal,
  fetchImpl = globalThis.fetch,
}) {
  const resolvedFetch = typeof fetchImpl === 'function' ? fetchImpl : globalThis.fetch;
  if (typeof resolvedFetch !== 'function') throw new TypeError('Workspace document fetch requires fetch.');
  const qs = new URLSearchParams();
  const normalized = normalizeOutputDirRel(outputDirRel);
  if (normalized) qs.set('outputDirRel', normalized);
  const endpoint = typeof docEndpoint === 'function' ? docEndpoint(docId) : `${String(docEndpoint || '').replace(/\/+$/u, '')}/${encodeURIComponent(String(docId || '').trim())}`;
  const target = qs.size > 0 ? `${endpoint}?${qs.toString()}` : endpoint;
  const res = await resolvedFetch(target, { headers: { Accept: 'application/json' }, signal });
  return readWorkspaceJsonResponse(res);
}

export function downloadBlob(blob, filename, doc = globalThis.window?.document) {
  if (!doc) return;
  const host = doc.defaultView ?? globalThis;
  const anchor = doc.createElement('a');
  const url = host.URL.createObjectURL(blob);
  try {
    anchor.href = url;
    anchor.download = filename;
    doc.body.appendChild(anchor);
    anchor.click();
  } finally {
    anchor.remove();
    host.setTimeout(() => host.URL.revokeObjectURL(url), 1000);
  }
}

// The host explicitly chooses whether its primary importer can fall back after a failure.
export async function importWithFallback({ primary, fallback, accepts, recover }) {
  if (primary) {
    let result;
    try { result = await primary(); }
    catch (error) {
      if (!recover?.(error)) throw error;
      return fallback();
    }
    if (accepts(result)) return result;
  }
  return fallback();
}
