import { validateManifest } from '../resolver.mjs';
import { importWithFallback, writeBlobToFileHandle } from '../transfer/browser-files.mjs';
import { sha256Hex } from './web-app-manifest.mjs';

// Headless, browser/OS-agnostic Web App capability discovery, launchQueue/file/share bridges, and O(1) input-mode hysteresis.
export const WEB_APP_HOST_FACTS = Object.freeze([
  'async-clipboard', 'browser-dom', 'cache-storage', 'canvas-desynchronized', 'file-handling-launch-queue',
  'file-system-access', 'gamepad', 'managed-configuration', 'offline-ready', 'pointer-events', 'secure-context',
  'service-worker', 'standalone-display', 'tabbed-display', 'touch-points', 'wake-lock', 'web-share',
  'web-share-files', 'web-standard-runtime', 'webmcp-model-context', 'window-controls-overlay',
]);
export const INPUT_MODE_PRIORITIES = Object.freeze({ touch: 3, pen: 3, keyboard: 2, mouse: 2, gamepad: 1 });
export const webAppCapabilityLimits = Object.freeze({
  maxFiles: 16, defaultMaxFileBytes: 10_485_760, ceilingMaxFileBytes: 52_428_800,
  defaultMaxShareBytes: 5_242_880, maxManagedConfigKeys: 64, maxManagedConfigBytes: 65_536, defaultInputHysteresisMs: 5_000,
});

const encoder = new TextEncoder();
function reject(code, message = code) { throw Object.assign(new Error(message), { code }); }
function isPlainObject(v) { return Boolean(v) && typeof v === 'object' && !Array.isArray(v) && [Object.prototype, null].includes(Object.getPrototypeOf(v)); }
function normalizeHttpUrl(raw) {
  const url = new URL(String(raw || '').trim());
  if ((url.protocol !== 'http:' && url.protocol !== 'https:') || url.username || url.password) {
    reject('PWA_CAP_INVALID_URL', 'Expected an HTTP or HTTPS URL without embedded credentials');
  }
  return url.toString();
}

export function collectWebAppHostFacts(host = globalThis.window, { probeCanvas = false } = {}) {
  const facts = new Set();
  if (typeof Blob === 'function' && typeof URL === 'function' && typeof crypto?.subtle === 'object') facts.add('web-standard-runtime');
  if (!host || typeof host !== 'object') return Object.freeze([...facts].sort());
  const doc = host.document, nav = host.navigator, secure = host.isSecureContext === true;
  if (typeof doc?.createElement === 'function') facts.add('browser-dom');
  if (secure) facts.add('secure-context');
  const sw = secure && typeof nav?.serviceWorker?.register === 'function';
  if (sw) facts.add('service-worker');
  const cachesOk = typeof host.caches?.open === 'function';
  if (cachesOk) facts.add('cache-storage');
  if ((sw && cachesOk) || Boolean(nav?.serviceWorker?.controller)) facts.add('offline-ready');
  const matches = query => { try { return host.matchMedia?.(query)?.matches === true; } catch { return false; } };
  if (['standalone', 'fullscreen', 'minimal-ui'].some(mode => matches(`(display-mode: ${mode})`))) facts.add('standalone-display');
  if (Boolean(nav?.windowControlsOverlay) || matches('(display-mode: window-controls-overlay)')) facts.add('window-controls-overlay');
  if (matches('(display-mode: tabbed)')) facts.add('tabbed-display');
  if (typeof host.showOpenFilePicker === 'function' && typeof host.showSaveFilePicker === 'function') facts.add('file-system-access');
  if (typeof host.launchQueue?.setConsumer === 'function') facts.add('file-handling-launch-queue');
  if (typeof nav?.share === 'function') {
    facts.add('web-share');
    if (typeof nav.canShare === 'function') facts.add('web-share-files');
  }
  if (typeof nav?.clipboard?.read === 'function' || typeof nav?.clipboard?.writeText === 'function') facts.add('async-clipboard');
  if (typeof host.PointerEvent === 'function' || 'onpointerdown' in host) facts.add('pointer-events');
  if (Number(nav?.maxTouchPoints) > 0) facts.add('touch-points');
  if (typeof nav?.getGamepads === 'function') facts.add('gamepad');
  if (typeof nav?.wakeLock?.request === 'function') facts.add('wake-lock');
  if (typeof nav?.managed?.getManagedConfiguration === 'function') facts.add('managed-configuration');
  if (Boolean(doc?.modelContext || nav?.modelContext)) facts.add('webmcp-model-context');
  if (probeCanvas && typeof doc?.createElement === 'function') {
    try {
      const ctx = doc.createElement('canvas')?.getContext?.('2d', { desynchronized: true });
      if (ctx?.getContextAttributes?.()?.desynchronized === true) facts.add('canvas-desynchronized');
    } catch { /* Optional low-latency canvas probe unsupported. */ }
  }
  return Object.freeze([...facts].sort());
}

function matchesAcceptSpec(file, accept) {
  if (!accept) return true;
  const name = String(file?.name ?? '').toLowerCase(), mime = String(file?.type ?? '').toLowerCase();
  const rules = Array.isArray(accept)
    ? accept.map(token => String(token).toLowerCase())
    : Object.entries(accept).flatMap(([k, exts]) => [k.toLowerCase(), ...(Array.isArray(exts) ? exts : [exts]).map(e => String(e).toLowerCase())]);
  return !rules.length || rules.some(rule => rule.startsWith('.') ? name.endsWith(rule) : rule.endsWith('/*') ? mime.startsWith(rule.slice(0, -1)) : mime === rule);
}

function checkBounds({ maxFiles = webAppCapabilityLimits.maxFiles, maxBytes = webAppCapabilityLimits.defaultMaxFileBytes } = {}) {
  if (!Number.isSafeInteger(maxFiles) || maxFiles < 1 || maxFiles > webAppCapabilityLimits.maxFiles) reject('PWA_CAP_INVALID_BOUNDS');
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 1 || maxBytes > webAppCapabilityLimits.ceilingMaxFileBytes) reject('PWA_CAP_INVALID_BOUNDS');
  return { maxFiles, maxBytes };
}

async function normalizeFileEntries(entries, { accept, maxFiles, maxBytes }) {
  const files = [], rejected = [];
  let totalBytes = 0;
  for (const raw of entries) {
    if (files.length >= maxFiles) { rejected.push(Object.freeze({ name: String(raw?.name ?? ''), reason: 'max_files_exceeded' })); continue; }
    let handle = null, file = raw;
    if (raw && typeof raw.getFile === 'function') {
      if (raw.kind !== undefined && raw.kind !== 'file') continue;
      handle = typeof raw.createWritable === 'function' ? raw : null;
      file = await raw.getFile();
    } else if (raw && typeof raw.getAsFileSystemHandle === 'function') {
      const candidate = await raw.getAsFileSystemHandle();
      if (candidate?.kind === 'file' && typeof candidate.getFile === 'function') {
        handle = typeof candidate.createWritable === 'function' ? candidate : null;
        file = await candidate.getFile();
      } else if (typeof raw.getAsFile === 'function') file = raw.getAsFile();
    } else if (raw && typeof raw.getAsFile === 'function') file = raw.getAsFile();
    if (!file || typeof file.size !== 'number' || typeof file.name !== 'string') { rejected.push(Object.freeze({ name: '', reason: 'invalid_file' })); continue; }
    if (file.size > maxBytes || totalBytes + file.size > maxBytes * maxFiles) { rejected.push(Object.freeze({ name: file.name, reason: 'file_too_large' })); continue; }
    if (!matchesAcceptSpec(file, accept)) { rejected.push(Object.freeze({ name: file.name, reason: 'unsupported_type' })); continue; }
    totalBytes += file.size;
    files.push(Object.freeze({
      name: file.name, type: String(file.type ?? ''), size: file.size,
      lastModified: Number.isFinite(file.lastModified) ? file.lastModified : 0, file, handle,
    }));
  }
  return { files: Object.freeze(files), rejected: Object.freeze(rejected) };
}

export function consumeLaunchQueueFiles(launchQueue, onLaunch, options = {}) {
  if (typeof onLaunch !== 'function') reject('PWA_CAP_INVALID_CALLBACK');
  const bounds = checkBounds(options);
  if (typeof launchQueue?.setConsumer !== 'function') return Object.freeze({ supported: false });
  launchQueue.setConsumer(async launchParams => {
    const rawFiles = Array.isArray(launchParams?.files) ? launchParams.files : [];
    let targetUrl = null;
    if (typeof launchParams?.targetURL === 'string' && launchParams.targetURL) {
      const parsed = new URL(launchParams.targetURL);
      if (options.allowedOrigin && parsed.origin !== options.allowedOrigin) reject('PWA_CAP_CROSS_ORIGIN_LAUNCH');
      targetUrl = parsed.toString();
    }
    const { files, rejected } = await normalizeFileEntries(rawFiles, { ...bounds, accept: options.accept });
    await onLaunch(Object.freeze({ files, rejected, targetUrl }));
  });
  return Object.freeze({ supported: true });
}

export async function openFilesWithFallback({
  host = globalThis.window, fallbackFiles, description = 'Supported files', accept, multiple = false,
  maxFiles = webAppCapabilityLimits.maxFiles, maxBytes = webAppCapabilityLimits.defaultMaxFileBytes,
} = {}) {
  const bounds = checkBounds({ maxFiles: multiple ? maxFiles : 1, maxBytes });
  const hasPicker = typeof host?.showOpenFilePicker === 'function';
  if (!hasPicker && typeof fallbackFiles !== 'function') {
    return Object.freeze({ cancelled: false, source: 'unavailable', files: Object.freeze([]), rejected: Object.freeze([]) });
  }
  return importWithFallback({
    primary: hasPicker ? async () => {
      try {
        const pickerOpts = { multiple: Boolean(multiple), ...(isPlainObject(accept) ? { types: [{ description, accept }] } : {}) };
        const handles = await host.showOpenFilePicker(pickerOpts);
        return Object.freeze({ cancelled: false, source: 'picker', ...(await normalizeFileEntries(Array.isArray(handles) ? handles : [], { ...bounds, accept })) });
      } catch (error) {
        if (error?.name === 'AbortError') return Object.freeze({ cancelled: true, source: 'picker', files: Object.freeze([]), rejected: Object.freeze([]) });
        throw error;
      }
    } : undefined,
    accepts: result => Boolean(result),
    recover: error => typeof fallbackFiles === 'function' && ['SecurityError', 'TypeError', 'NotSupportedError'].includes(error?.name),
    fallback: async () => {
      const list = typeof fallbackFiles === 'function' ? await fallbackFiles() : [];
      if (!list) return Object.freeze({ cancelled: true, source: 'fallback', files: Object.freeze([]), rejected: Object.freeze([]) });
      return Object.freeze({ cancelled: false, source: 'fallback', ...(await normalizeFileEntries(Array.from(list), { ...bounds, accept })) });
    },
  });
}

export async function writeBackFileItem(item, blob) {
  return item?.handle ? writeBlobToFileHandle(item.handle, blob) : false;
}

export async function shareWithFallback(payload, { host = globalThis.window, fallback, maxBytes = webAppCapabilityLimits.defaultMaxShareBytes } = {}) {
  if (!isPlainObject(payload)) reject('PWA_CAP_INVALID_SHARE_PAYLOAD');
  const shareData = {};
  if (payload.title !== undefined) shareData.title = String(payload.title).trim().slice(0, 512);
  if (payload.text !== undefined) {
    const text = String(payload.text);
    if (encoder.encode(text).byteLength > maxBytes) reject('PWA_CAP_SHARE_TOO_LARGE');
    shareData.text = text;
  }
  if (payload.url !== undefined && String(payload.url).trim()) shareData.url = normalizeHttpUrl(payload.url);
  if (payload.files !== undefined) {
    if (!Array.isArray(payload.files) || payload.files.length > webAppCapabilityLimits.maxFiles) reject('PWA_CAP_INVALID_SHARE_FILES');
    let total = 0;
    for (const file of payload.files) {
      if (!file || typeof file.size !== 'number') reject('PWA_CAP_INVALID_SHARE_FILES');
      total += file.size;
      if (total > maxBytes) reject('PWA_CAP_SHARE_TOO_LARGE');
    }
    if (payload.files.length) shareData.files = payload.files;
  }
  if (!Object.keys(shareData).length) reject('PWA_CAP_EMPTY_SHARE_PAYLOAD');

  const nav = host?.navigator;
  if (typeof nav?.share === 'function') {
    let eligible = !shareData.files;
    if (typeof nav.canShare === 'function') { try { eligible = nav.canShare(shareData) === true; } catch { eligible = false; } }
    if (eligible) {
      try { await nav.share(shareData); return 'shared'; }
      catch (error) { if (error?.name === 'AbortError') return ''; }
    }
  }
  if (typeof fallback === 'function') { await fallback(shareData); return 'fallback'; }
  return null;
}

function extractUrlFromText(text) {
  const match = /\bhttps?:\/\/[^\s<>"']+/i.exec(text || '');
  if (!match) return '';
  try { return normalizeHttpUrl(match[0]); } catch { return ''; }
}

export async function consumeShareTarget(input, {
  pageCaptureStore, accept, maxFiles = webAppCapabilityLimits.maxFiles, maxBytes = webAppCapabilityLimits.defaultMaxShareBytes,
} = {}) {
  const bounds = checkBounds({ maxFiles, maxBytes });
  let title = '', text = '', rawUrl = '', rawFiles = [];
  if (typeof FormData === 'function' && input instanceof FormData) {
    title = String(input.get('title') ?? '').trim().slice(0, 512);
    text = String(input.get('text') ?? '');
    rawUrl = String(input.get('url') ?? '').trim();
    for (const [, v] of input.entries()) if (typeof v === 'object' && v !== null && typeof v.size === 'number' && typeof v.name === 'string') rawFiles.push(v);
  } else {
    const params = input instanceof URLSearchParams ? input
      : input instanceof URL ? input.searchParams
      : typeof input === 'string' ? (input.includes('://') ? new URL(input).searchParams : new URLSearchParams(input.replace(/^\?/, '')))
      : isPlainObject(input) && input.searchParams instanceof URLSearchParams ? input.searchParams
      : reject('PWA_CAP_INVALID_SHARE_INPUT');
    title = String(params.get('title') ?? '').trim().slice(0, 512);
    text = String(params.get('text') ?? '');
    rawUrl = String(params.get('url') ?? '').trim();
  }
  if (encoder.encode(text).byteLength > bounds.maxBytes) reject('PWA_CAP_SHARE_TOO_LARGE');
  const url = rawUrl ? normalizeHttpUrl(rawUrl) : extractUrlFromText(text);
  const { files, rejected } = await normalizeFileEntries(rawFiles, { ...bounds, accept });
  const stagedCapture = pageCaptureStore && url && (text.trim() || title) ? pageCaptureStore.stage(url, '', text.trim() || title) : null;
  return Object.freeze({ title, text, url, files, rejected, stagedCapture });
}

export function createInputModeTracker({
  initialMode = 'mouse', hysteresisMs = webAppCapabilityLimits.defaultInputHysteresisMs, now = Date.now,
} = {}) {
  if (!Object.hasOwn(INPUT_MODE_PRIORITIES, initialMode)) reject('PWA_CAP_INVALID_INPUT_MODE');
  if (!Number.isSafeInteger(hysteresisMs) || hysteresisMs < 0 || hysteresisMs > 600_000 || typeof now !== 'function') reject('PWA_CAP_INVALID_HYSTERESIS');
  let mode = initialMode, pointerType = ['touch', 'pen', 'mouse'].includes(initialMode) ? initialMode : null, lastUpdatedAt = null;
  const lastSeen = { touch: -Infinity, pen: -Infinity, keyboard: -Infinity, mouse: -Infinity, gamepad: -Infinity };

  function classifyEvent(event) {
    if (!event || typeof event !== 'object') return null;
    if (typeof event.pointerType === 'string' && Object.hasOwn(INPUT_MODE_PRIORITIES, event.pointerType)) return event.pointerType;
    const type = String(event.type ?? '').toLowerCase();
    if (type === 'keydown' || type === 'keyup') return 'keyboard';
    if (type === 'gamepad' || type === 'gamepadconnected' || event.gamepad) return 'gamepad';
    if (type.startsWith('touch')) return 'touch';
    if (type.startsWith('mouse') || type === 'wheel') return 'mouse';
    return null;
  }
  const snapshot = () => Object.freeze({ mode, pointerType, priority: INPUT_MODE_PRIORITIES[mode], acceptsAllInputs: true, lastUpdatedAt });
  function observe(event, timestamp = now()) {
    if (typeof timestamp !== 'number' || !Number.isFinite(timestamp)) reject('PWA_CAP_INVALID_TIMESTAMP');
    const incoming = classifyEvent(event);
    if (!incoming) return snapshot();
    lastSeen[incoming] = Math.max(lastSeen[incoming], timestamp);
    const nextPriority = INPUT_MODE_PRIORITIES[incoming];
    if (nextPriority >= INPUT_MODE_PRIORITIES[mode]) {
      mode = incoming;
      if (['touch', 'pen', 'mouse'].includes(incoming)) pointerType = incoming;
      lastUpdatedAt = timestamp;
      return snapshot();
    }
    let mostRecentHigher = -Infinity;
    for (const [candidate, rank] of Object.entries(INPUT_MODE_PRIORITIES)) {
      if (rank > nextPriority && lastSeen[candidate] > mostRecentHigher) mostRecentHigher = lastSeen[candidate];
    }
    if (timestamp - mostRecentHigher >= hysteresisMs) {
      mode = incoming;
      if (['touch', 'pen', 'mouse'].includes(incoming)) pointerType = incoming;
      lastUpdatedAt = timestamp;
    }
    return snapshot();
  }
  return Object.freeze({ observe, state: snapshot });
}

function deepFreezePlain(value) {
  if (Array.isArray(value)) return Object.freeze(value.map(deepFreezePlain));
  if (isPlainObject(value)) {
    const copy = {};
    for (const [k, v] of Object.entries(value)) copy[k] = deepFreezePlain(v);
    return Object.freeze(copy);
  }
  return value;
}

export async function readManagedConfiguration(keys, navigatorLike = globalThis.navigator, { maxBytes = webAppCapabilityLimits.maxManagedConfigBytes } = {}) {
  if (!Array.isArray(keys) || keys.length === 0 || keys.length > webAppCapabilityLimits.maxManagedConfigKeys
    || !keys.every(k => typeof k === 'string' && k.length > 0 && k.length <= 128 && !/[\u0000-\u001f\u007f]/.test(k))
    || new Set(keys).size !== keys.length) reject('PWA_CAP_INVALID_MANAGED_KEYS');
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 1 || maxBytes > webAppCapabilityLimits.maxManagedConfigBytes) reject('PWA_CAP_INVALID_BOUNDS');
  if (typeof navigatorLike?.managed?.getManagedConfiguration !== 'function') return null;
  let raw;
  try { raw = await navigatorLike.managed.getManagedConfiguration([...keys]); } catch { return null; }
  if (!isPlainObject(raw)) return null;
  const filtered = {};
  for (const key of keys) if (Object.hasOwn(raw, key) && raw[key] !== undefined) filtered[key] = raw[key];
  const serialized = JSON.stringify(filtered);
  if (encoder.encode(serialized).byteLength > maxBytes) reject('PWA_CAP_MANAGED_CONFIG_TOO_LARGE');
  return deepFreezePlain(JSON.parse(serialized));
}

const baseCapabilitiesSchema = Object.freeze({
  id: 'web/app-capabilities', major: 1, owner: 'agentic-gateway', operation: 'bridge',
  input: 'host browser primitives, launchQueue handles, share payloads, input events or managed-config keys',
  output: 'verified host facts, bounded file/share items, active input mode or frozen managed config',
  mode: 'local', fidelity: 'standards-feature-detected', locality: 'device',
  features: ['host-fact-discovery', 'launch-queue-files', 'open-file-picker-fallback', 'web-share-target', 'input-mode-hysteresis', 'managed-configuration'],
  losses: [
    'never sniffs User-Agent strings, probes hardware ports or prompts permissions during discovery',
    'writable file handles do not retain edit permission across browser restarts without user re-grant',
  ],
  routes: ['host-facts', 'file-launch', 'share', 'input-mode', 'managed-config'],
  requirements: {
    'host-facts': ['web-standard-runtime'],
    'file-launch': ['browser-dom', 'file-handling-launch-queue'],
    share: ['browser-dom', 'web-share'],
    'input-mode': ['web-standard-runtime'],
    'managed-config': ['browser-dom', 'managed-configuration'],
  },
});
const baseCapabilitiesDigest = sha256Hex(JSON.stringify(baseCapabilitiesSchema)), defaultRevision = '0'.repeat(40);
export function createWebAppCapabilitiesManifest({ revision = defaultRevision } = {}) {
  return validateManifest({ ...baseCapabilitiesSchema, schemaDigest: baseCapabilitiesDigest, revision });
}
export const webAppCapabilitiesManifest = createWebAppCapabilitiesManifest();

export function createWebAppCapabilitiesEntry(bindings = {}, { revision = defaultRevision } = {}) {
  if (!isPlainObject(bindings)) reject('PWA_CAP_INVALID_BINDINGS');
  const manifest = createWebAppCapabilitiesManifest({ revision });
  const wrap = handler => {
    const invoke = typeof handler === 'function' ? handler : handler?.invoke;
    if (typeof invoke !== 'function') reject('PWA_CAP_INVALID_BINDINGS');
    return Object.freeze({ revision: manifest.revision, schemaDigest: manifest.schemaDigest, costUsd: 0, offline: true, invoke });
  };
  const resolved = {
    'host-facts': wrap(bindings['host-facts'] ?? (req => collectWebAppHostFacts(req?.host, req?.options))),
    'input-mode': wrap(bindings['input-mode'] ?? (req => createInputModeTracker(req))),
  };
  for (const route of ['file-launch', 'share', 'managed-config']) if (bindings[route] !== undefined) resolved[route] = wrap(bindings[route]);
  return Object.freeze({ manifest, bindings: Object.freeze(resolved) });
}
