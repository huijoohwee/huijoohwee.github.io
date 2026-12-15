import { validateManifest } from '../resolver.mjs';

// Portable W3C/WHATWG & desktop/ChromeOS Web App Manifest validator, serializer, and capability projector.
export const DISPLAY_MODES = Object.freeze(['fullscreen', 'standalone', 'minimal-ui', 'browser']);
export const DISPLAY_OVERRIDES = Object.freeze(['fullscreen', 'standalone', 'minimal-ui', 'browser', 'window-controls-overlay', 'tabbed']);
export const ICON_PURPOSES = Object.freeze(['any', 'maskable', 'monochrome']);
export const ORIENTATIONS = Object.freeze(['any', 'natural', 'landscape', 'landscape-primary', 'landscape-secondary', 'portrait', 'portrait-primary', 'portrait-secondary']);
export const LAUNCH_CLIENT_MODES = Object.freeze(['auto', 'focus-existing', 'navigate-existing', 'navigate-new']);
export const HANDLE_LINKS_MODES = Object.freeze(['auto', 'preferred', 'not-preferred']);
export const SAFELISTED_PROTOCOLS = Object.freeze(['bitcoin', 'cabal', 'dat', 'did', 'doi', 'dweb', 'ethereum', 'geo', 'hyper', 'im', 'ipfs', 'ipns', 'irc', 'ircs', 'magnet', 'mailto', 'matrix', 'mms', 'news', 'nntp', 'openpgp4fpr', 'sip', 'sms', 'smsto', 'ssb', 'ssh', 'tel', 'urn', 'webcal', 'wtai', 'xmpp']);
export const webAppManifestLimits = Object.freeze({
  maxManifestBytes: 262_144, maxNameLength: 128, maxShortNameLength: 32, recommendedShortNameLength: 12,
  maxDescriptionLength: 1_000, maxIcons: 32, maxShortcuts: 10, maxFileHandlers: 32, maxProtocolHandlers: 16,
  minInstallableIconSize: 192, recommendedInstallableIconSize: 512,
});

const encoder = new TextEncoder();
const displaySet = new Set(DISPLAY_MODES), overrideSet = new Set(DISPLAY_OVERRIDES);
const purposeSet = new Set(ICON_PURPOSES), orientationSet = new Set(ORIENTATIONS);
const clientModeSet = new Set(LAUNCH_CLIENT_MODES), handleLinksSet = new Set(HANDLE_LINKS_MODES);
const safelistedSet = new Set(SAFELISTED_PROTOCOLS);
const installableDisplays = new Set(['standalone', 'fullscreen', 'minimal-ui', 'window-controls-overlay', 'tabbed']);
const mimePattern = /^[a-z0-9][a-z0-9!#$&^_.+-]{0,63}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,63}$/i;
const extPattern = /^\.[a-z0-9][a-z0-9._+-]{0,31}$/i;
const colorPattern = /^(?:#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|(?:rgb|hsl)a?\(\s*[0-9.%,\s/+-]+\)|[a-z]{3,24})$/i;
const sha256H0 = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]);
const sha256K = new Uint32Array([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]);

function reject(code, message = code) { throw Object.assign(new Error(message), { code }); }
function isPlainObject(v) { return Boolean(v) && typeof v === 'object' && !Array.isArray(v) && [Object.prototype, null].includes(Object.getPrototypeOf(v)); }
function cleanText(v, max) { return typeof v === 'string' && v.trim().length > 0 && v.length <= max && !/[\u0000-\u001f\u007f]/.test(v); }
function isSecureWebUrl(url) {
  return !url.username && !url.password && (url.protocol === 'https:' || (url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)));
}
function withinScope(targetUrl, scopeUrl) {
  return targetUrl.origin === scopeUrl.origin && (targetUrl.pathname === scopeUrl.pathname || targetUrl.pathname.startsWith(scopeUrl.pathname.endsWith('/') ? scopeUrl.pathname : scopeUrl.pathname + '/'));
}

export function sha256Hex(text) {
  const bytes = typeof text === 'string' ? encoder.encode(text) : text;
  const len = bytes.byteLength, total = Math.ceil((len + 9) / 64) * 64, padded = new Uint8Array(total), view = new DataView(padded.buffer);
  padded.set(bytes); padded[len] = 0x80;
  view.setUint32(total - 8, Math.floor(len / 0x20000000), false); view.setUint32(total - 4, (len << 3) >>> 0, false);
  let [h0, h1, h2, h3, h4, h5, h6, h7] = sha256H0;
  const w = new Uint32Array(64);
  for (let offset = 0; offset < total; offset += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const x = w[i - 15], y = w[i - 2];
      w[i] = (w[i - 16] + (((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3)) + w[i - 7] + (((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10))) >>> 0;
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (let i = 0; i < 64; i++) {
      const t1 = (h + (((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7))) + ((e & f) ^ (~e & g)) + sha256K[i] + w[i]) >>> 0;
      const t2 = ((((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10))) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
  }
  const out = new Uint8Array(32), outView = new DataView(out.buffer);
  [h0, h1, h2, h3, h4, h5, h6, h7].forEach((word, idx) => outView.setUint32(idx * 4, word, false));
  return Array.from(out, b => b.toString(16).padStart(2, '0')).join('');
}

function parseIconList(icons, manifestUrl, errors, warnings) {
  if (icons === undefined) return { normalized: [], has192: false, has512: false, hasMaskablePurpose: false };
  if (!Array.isArray(icons) || icons.length > webAppManifestLimits.maxIcons) {
    errors.push('PWA_MANIFEST_INVALID_ICONS');
    return { normalized: [], has192: false, has512: false, hasMaskablePurpose: false };
  }
  let has192 = false, has512 = false, hasMaskablePurpose = false;
  const normalized = [];
  for (const icon of icons) {
    if (!isPlainObject(icon) || !cleanText(icon.src, 2048)) { errors.push('PWA_MANIFEST_INVALID_ICON_ENTRY'); continue; }
    let resolved;
    try { resolved = new URL(icon.src, manifestUrl); } catch { errors.push('PWA_MANIFEST_INVALID_ICON_URL'); continue; }
    if (!isSecureWebUrl(resolved)) { errors.push('PWA_MANIFEST_INSECURE_ICON_URL'); continue; }
    if (icon.type !== undefined && (!cleanText(icon.type, 128) || !mimePattern.test(icon.type) || !icon.type.toLowerCase().startsWith('image/'))) {
      errors.push('PWA_MANIFEST_INVALID_ICON_TYPE'); continue;
    }
    const purposes = icon.purpose === undefined ? ['any'] : String(icon.purpose).trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!purposes.length || !purposes.every(p => purposeSet.has(p))) { errors.push('PWA_MANIFEST_INVALID_ICON_PURPOSE'); continue; }
    if (purposes.includes('any') && purposes.includes('maskable')) warnings.push('PWA_MANIFEST_COMBINED_ANY_MASKABLE_ICON');
    const isAny = purposes.includes('any');
    if (purposes.includes('maskable') && !isAny) hasMaskablePurpose = true;
    const isSvg = icon.type?.toLowerCase() === 'image/svg+xml' || resolved.pathname.toLowerCase().endsWith('.svg');
    let sizesText;
    if (icon.sizes !== undefined) {
      if (!cleanText(icon.sizes, 128)) { errors.push('PWA_MANIFEST_INVALID_ICON_SIZES'); continue; }
      const tokens = icon.sizes.trim().toLowerCase().split(/\s+/);
      let validSizes = true;
      for (const token of tokens) {
        if (token === 'any') { if (isAny) { has192 = true; has512 = true; } continue; }
        const m = /^([1-9][0-9]{0,3})x([1-9][0-9]{0,3})$/.exec(token);
        if (!m) { errors.push('PWA_MANIFEST_INVALID_ICON_SIZES'); validSizes = false; break; }
        const minEdge = Math.min(Number(m[1]), Number(m[2]));
        if (isAny && minEdge >= webAppManifestLimits.minInstallableIconSize) has192 = true;
        if (isAny && minEdge >= webAppManifestLimits.recommendedInstallableIconSize) has512 = true;
      }
      if (!validSizes) continue;
      sizesText = tokens.join(' ');
    } else if (isSvg && isAny) { has192 = true; has512 = true; }
    normalized.push(Object.freeze({
      src: icon.src, ...(sizesText ? { sizes: sizesText } : {}),
      ...(icon.type ? { type: icon.type.toLowerCase() } : {}), purpose: [...new Set(purposes)].join(' '),
    }));
  }
  return { normalized, has192, has512, hasMaskablePurpose };
}

export function validateWebAppManifest(manifestInput, { baseUrl = 'https://app.example/manifest.webmanifest' } = {}) {
  let manifestUrl;
  try { manifestUrl = new URL(baseUrl); } catch { reject('PWA_MANIFEST_INVALID_BASE_URL'); }
  if (!isSecureWebUrl(manifestUrl)) reject('PWA_MANIFEST_INSECURE_ORIGIN');
  let raw = manifestInput;
  if (typeof manifestInput === 'string') {
    if (encoder.encode(manifestInput).byteLength > webAppManifestLimits.maxManifestBytes) reject('PWA_MANIFEST_TOO_LARGE');
    try { raw = JSON.parse(manifestInput); } catch { reject('PWA_MANIFEST_INVALID_JSON'); }
  }
  if (!isPlainObject(raw)) reject('PWA_MANIFEST_EXPECTED_OBJECT');

  const errors = [], warnings = [], normalized = {};
  if (raw.name !== undefined) {
    if (!cleanText(raw.name, webAppManifestLimits.maxNameLength)) errors.push('PWA_MANIFEST_INVALID_NAME');
    else normalized.name = raw.name.trim();
  }
  if (raw.short_name !== undefined) {
    if (!cleanText(raw.short_name, webAppManifestLimits.maxShortNameLength)) errors.push('PWA_MANIFEST_INVALID_SHORT_NAME');
    else {
      normalized.short_name = raw.short_name.trim();
      if (normalized.short_name.length > webAppManifestLimits.recommendedShortNameLength) warnings.push('PWA_MANIFEST_SHORT_NAME_TRUNCATION_RISK');
    }
  }
  if (!normalized.name && !normalized.short_name) errors.push('PWA_MANIFEST_NAME_REQUIRED');
  if (raw.description !== undefined) {
    if (typeof raw.description !== 'string' || raw.description.length > webAppManifestLimits.maxDescriptionLength || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(raw.description)) {
      errors.push('PWA_MANIFEST_INVALID_DESCRIPTION');
    } else normalized.description = raw.description;
  }

  let startUrl, scopeUrl;
  try { startUrl = new URL(raw.start_url ?? '.', manifestUrl); } catch { errors.push('PWA_MANIFEST_INVALID_START_URL'); startUrl = new URL('.', manifestUrl); }
  if (startUrl.origin !== manifestUrl.origin || !isSecureWebUrl(startUrl)) errors.push('PWA_MANIFEST_CROSS_ORIGIN_START_URL');
  try { scopeUrl = new URL(raw.scope ?? new URL('.', startUrl).pathname, manifestUrl); } catch { errors.push('PWA_MANIFEST_INVALID_SCOPE'); scopeUrl = new URL('.', startUrl); }
  if (scopeUrl.origin !== manifestUrl.origin || !isSecureWebUrl(scopeUrl)) errors.push('PWA_MANIFEST_CROSS_ORIGIN_SCOPE');
  if (startUrl.origin === scopeUrl.origin && !withinScope(startUrl, scopeUrl)) errors.push('PWA_MANIFEST_START_URL_OUTSIDE_SCOPE');
  normalized.start_url = raw.start_url ?? startUrl.pathname + startUrl.search;
  normalized.scope = raw.scope ?? scopeUrl.pathname;

  if (raw.id !== undefined) {
    if (!cleanText(raw.id, 1024)) errors.push('PWA_MANIFEST_INVALID_ID');
    else {
      let idUrl;
      try { idUrl = new URL(raw.id, manifestUrl.origin + '/'); } catch { errors.push('PWA_MANIFEST_INVALID_ID'); }
      if (idUrl && (idUrl.origin !== manifestUrl.origin || !isSecureWebUrl(idUrl))) errors.push('PWA_MANIFEST_CROSS_ORIGIN_ID');
      else if (idUrl) normalized.id = raw.id;
    }
  }

  const display = raw.display ?? 'browser';
  if (typeof display !== 'string' || !displaySet.has(display)) errors.push('PWA_MANIFEST_INVALID_DISPLAY');
  else normalized.display = display;

  let overrides = [];
  if (raw.display_override !== undefined) {
    if (!Array.isArray(raw.display_override) || !raw.display_override.every(d => typeof d === 'string' && overrideSet.has(d)) || new Set(raw.display_override).size !== raw.display_override.length) {
      errors.push('PWA_MANIFEST_INVALID_DISPLAY_OVERRIDE');
    } else {
      overrides = [...raw.display_override];
      normalized.display_override = Object.freeze(overrides);
    }
  }

  for (const colorKey of ['theme_color', 'background_color']) {
    if (raw[colorKey] !== undefined) {
      if (!cleanText(raw[colorKey], 64) || !colorPattern.test(raw[colorKey].trim())) errors.push('PWA_MANIFEST_INVALID_' + colorKey.toUpperCase());
      else normalized[colorKey] = raw[colorKey].trim();
    }
  }
  if (raw.orientation !== undefined) {
    if (typeof raw.orientation !== 'string' || !orientationSet.has(raw.orientation)) errors.push('PWA_MANIFEST_INVALID_ORIENTATION');
    else normalized.orientation = raw.orientation;
  }

  const iconAudit = parseIconList(raw.icons, manifestUrl, errors, warnings);
  if (iconAudit.normalized.length) normalized.icons = Object.freeze(iconAudit.normalized);
  if (!iconAudit.has192) warnings.push('PWA_MANIFEST_MISSING_192_ICON');
  if (!iconAudit.has512) warnings.push('PWA_MANIFEST_MISSING_512_ICON');
  if (!iconAudit.hasMaskablePurpose) warnings.push('PWA_MANIFEST_MISSING_MASKABLE_ICON');

  if (raw.shortcuts !== undefined) {
    if (!Array.isArray(raw.shortcuts) || raw.shortcuts.length > webAppManifestLimits.maxShortcuts) errors.push('PWA_MANIFEST_INVALID_SHORTCUTS');
    else {
      const shortcuts = [];
      for (const item of raw.shortcuts) {
        if (!isPlainObject(item) || !cleanText(item.name, webAppManifestLimits.maxNameLength) || !cleanText(item.url, 1024)) { errors.push('PWA_MANIFEST_INVALID_SHORTCUT'); continue; }
        let shortcutUrl;
        try { shortcutUrl = new URL(item.url, manifestUrl); } catch { errors.push('PWA_MANIFEST_INVALID_SHORTCUT'); continue; }
        if (!withinScope(shortcutUrl, scopeUrl)) { errors.push('PWA_MANIFEST_SHORTCUT_OUTSIDE_SCOPE'); continue; }
        shortcuts.push(Object.freeze({ name: item.name.trim(), ...(cleanText(item.short_name, webAppManifestLimits.maxShortNameLength) ? { short_name: item.short_name.trim() } : {}), url: item.url }));
      }
      normalized.shortcuts = Object.freeze(shortcuts);
    }
  }

  if (raw.file_handlers !== undefined) {
    if (!Array.isArray(raw.file_handlers) || raw.file_handlers.length === 0 || raw.file_handlers.length > webAppManifestLimits.maxFileHandlers) {
      errors.push('PWA_MANIFEST_INVALID_FILE_HANDLERS');
    } else {
      const handlers = [];
      for (const fh of raw.file_handlers) {
        if (!isPlainObject(fh) || !cleanText(fh.action, 1024) || !isPlainObject(fh.accept) || !Object.keys(fh.accept).length) { errors.push('PWA_MANIFEST_INVALID_FILE_HANDLER'); continue; }
        let actionUrl;
        try { actionUrl = new URL(fh.action, manifestUrl); } catch { errors.push('PWA_MANIFEST_INVALID_FILE_HANDLER'); continue; }
        const inScope = withinScope(actionUrl, scopeUrl);
        if (!inScope) errors.push('PWA_MANIFEST_FILE_HANDLER_OUTSIDE_SCOPE');
        const launchType = fh.launch_type ?? 'single-client';
        const validLaunch = ['single-client', 'multiple-clients'].includes(launchType);
        if (!validLaunch) errors.push('PWA_MANIFEST_INVALID_LAUNCH_TYPE');
        const acceptMap = {};
        let validAccept = true;
        for (const [mime, exts] of Object.entries(fh.accept)) {
          const extList = Array.isArray(exts) ? exts : [exts];
          if (!mimePattern.test(mime) || !extList.length || !extList.every(ext => typeof ext === 'string' && extPattern.test(ext))) {
            errors.push('PWA_MANIFEST_INVALID_FILE_ACCEPT'); validAccept = false; break;
          }
          acceptMap[mime.toLowerCase()] = Object.freeze(extList.map(ext => ext.toLowerCase()));
        }
        if (inScope && validLaunch && validAccept) handlers.push(Object.freeze({ action: fh.action, accept: Object.freeze(acceptMap), launch_type: launchType }));
      }
      normalized.file_handlers = Object.freeze(handlers);
    }
  }

  if (raw.share_target !== undefined) {
    const st = raw.share_target;
    if (!isPlainObject(st) || !cleanText(st.action, 1024) || !isPlainObject(st.params)) errors.push('PWA_MANIFEST_INVALID_SHARE_TARGET');
    else {
      let actionUrl;
      try { actionUrl = new URL(st.action, manifestUrl); } catch { errors.push('PWA_MANIFEST_INVALID_SHARE_TARGET'); }
      if (actionUrl && !withinScope(actionUrl, scopeUrl)) errors.push('PWA_MANIFEST_SHARE_TARGET_OUTSIDE_SCOPE');
      const method = String(st.method ?? 'GET').toUpperCase(), enctype = String(st.enctype ?? 'application/x-www-form-urlencoded').toLowerCase();
      if (!['GET', 'POST'].includes(method)) errors.push('PWA_MANIFEST_INVALID_SHARE_METHOD');
      if (!['application/x-www-form-urlencoded', 'multipart/form-data'].includes(enctype) || (method === 'GET' && enctype !== 'application/x-www-form-urlencoded')) {
        errors.push('PWA_MANIFEST_INVALID_SHARE_ENCTYPE');
      }
      const params = {};
      for (const field of ['title', 'text', 'url']) {
        if (st.params[field] !== undefined) {
          if (!cleanText(st.params[field], 64)) errors.push('PWA_MANIFEST_INVALID_SHARE_PARAM');
          else params[field] = st.params[field].trim();
        }
      }
      if (st.params.files !== undefined) {
        if (method !== 'POST' || enctype !== 'multipart/form-data') errors.push('PWA_MANIFEST_SHARE_FILES_REQUIRES_MULTIPART_POST');
        const filesList = Array.isArray(st.params.files) ? st.params.files : [st.params.files];
        if (!filesList.length || !filesList.every(f => isPlainObject(f) && cleanText(f.name, 64) && (typeof f.accept === 'string' || Array.isArray(f.accept)))) {
          errors.push('PWA_MANIFEST_INVALID_SHARE_FILES');
        } else {
          params.files = Object.freeze(filesList.map(f => Object.freeze({
            name: f.name.trim(), accept: Object.freeze((Array.isArray(f.accept) ? f.accept : [f.accept]).map(x => String(x).trim().toLowerCase())),
          })));
        }
      }
      if (!Object.keys(params).length) errors.push('PWA_MANIFEST_EMPTY_SHARE_PARAMS');
      normalized.share_target = Object.freeze({ action: st.action, method, enctype, params: Object.freeze(params) });
    }
  }

  if (raw.protocol_handlers !== undefined) {
    if (!Array.isArray(raw.protocol_handlers) || raw.protocol_handlers.length === 0 || raw.protocol_handlers.length > webAppManifestLimits.maxProtocolHandlers) {
      errors.push('PWA_MANIFEST_INVALID_PROTOCOL_HANDLERS');
    } else {
      const handlers = [];
      for (const ph of raw.protocol_handlers) {
        if (!isPlainObject(ph) || !cleanText(ph.protocol, 64) || !cleanText(ph.url, 1024)) { errors.push('PWA_MANIFEST_INVALID_PROTOCOL_HANDLER'); continue; }
        const scheme = ph.protocol.toLowerCase();
        if (!/^web\+[a-z]+$/.test(scheme) && !safelistedSet.has(scheme)) { errors.push('PWA_MANIFEST_UNSUPPORTED_PROTOCOL_SCHEME'); continue; }
        if (!ph.url.includes('%s')) { errors.push('PWA_MANIFEST_PROTOCOL_MISSING_PLACEHOLDER'); continue; }
        let handlerUrl;
        try { handlerUrl = new URL(ph.url.replace('%s', 'x'), manifestUrl); } catch { errors.push('PWA_MANIFEST_INVALID_PROTOCOL_HANDLER'); continue; }
        if (!withinScope(handlerUrl, scopeUrl)) { errors.push('PWA_MANIFEST_PROTOCOL_OUTSIDE_SCOPE'); continue; }
        handlers.push(Object.freeze({ protocol: scheme, url: ph.url }));
      }
      normalized.protocol_handlers = Object.freeze(handlers);
    }
  }

  if (raw.launch_handler !== undefined) {
    const modes = isPlainObject(raw.launch_handler) ? (Array.isArray(raw.launch_handler.client_mode) ? raw.launch_handler.client_mode : [raw.launch_handler.client_mode]) : [];
    if (!modes.length || !modes.every(m => typeof m === 'string' && clientModeSet.has(m))) errors.push('PWA_MANIFEST_INVALID_LAUNCH_HANDLER');
    else normalized.launch_handler = Object.freeze({ client_mode: Array.isArray(raw.launch_handler.client_mode) ? Object.freeze([...modes]) : modes[0] });
  }
  if (raw.handle_links !== undefined) {
    if (typeof raw.handle_links !== 'string' || !handleLinksSet.has(raw.handle_links)) errors.push('PWA_MANIFEST_INVALID_HANDLE_LINKS');
    else normalized.handle_links = raw.handle_links;
  }

  const effectiveDisplay = overrides[0] ?? normalized.display ?? 'browser';
  const installable = errors.length === 0 && Boolean(normalized.name || normalized.short_name)
    && (installableDisplays.has(normalized.display) || overrides.some(d => installableDisplays.has(d)))
    && iconAudit.has192 && iconAudit.has512;

  const capabilities = Object.freeze({
    installable, effectiveDisplay, hasMaskableIcon: iconAudit.hasMaskablePurpose,
    windowControlsOverlay: overrides.includes('window-controls-overlay'),
    tabbedDisplay: overrides.includes('tabbed'),
    fileHandling: Boolean(normalized.file_handlers?.length),
    shareTarget: Boolean(normalized.share_target),
    shareTargetFiles: Boolean(normalized.share_target?.params?.files?.length),
    protocolHandling: Boolean(normalized.protocol_handlers?.length),
    shortcuts: Boolean(normalized.shortcuts?.length),
  });
  const requiredHostFacts = Object.freeze([
    'secure-context', 'service-worker',
    ...(capabilities.fileHandling ? ['file-handling-launch-queue'] : []),
    ...(capabilities.windowControlsOverlay ? ['window-controls-overlay'] : []),
    ...(capabilities.tabbedDisplay ? ['tabbed-display'] : []),
  ]);
  return Object.freeze({ ok: errors.length === 0, installable, errors: Object.freeze(errors), warnings: Object.freeze(warnings), normalized: Object.freeze(normalized), capabilities, requiredHostFacts });
}

export function serializeWebAppManifest(manifestInput, options) {
  const report = validateWebAppManifest(manifestInput, options);
  if (!report.ok) reject(report.errors[0] ?? 'PWA_MANIFEST_INVALID', report.errors.join(', '));
  return JSON.stringify(report.normalized, null, 2) + '\n';
}

export function projectWebAppManifestCapabilities(manifestInput, options) {
  const report = validateWebAppManifest(manifestInput, options);
  if (!report.ok) reject(report.errors[0] ?? 'PWA_MANIFEST_INVALID', report.errors.join(', '));
  const routes = ['install', 'offline'];
  const requirements = {
    install: ['browser-dom', 'secure-context', 'service-worker'],
    offline: ['browser-dom', 'secure-context', 'service-worker', 'cache-storage'],
  };
  if (report.capabilities.fileHandling) { routes.push('file-handling'); requirements['file-handling'] = ['browser-dom', 'secure-context', 'file-handling-launch-queue']; }
  if (report.capabilities.shareTarget) { routes.push('share-target'); requirements['share-target'] = ['browser-dom', 'secure-context', 'service-worker']; }
  if (report.capabilities.protocolHandling) { routes.push('protocol-handling'); requirements['protocol-handling'] = ['browser-dom', 'secure-context']; }
  if (report.capabilities.windowControlsOverlay) { routes.push('window-controls-overlay'); requirements['window-controls-overlay'] = ['browser-dom', 'secure-context', 'window-controls-overlay']; }
  return Object.freeze({
    capabilities: report.capabilities, routes: Object.freeze(routes),
    requirements: Object.freeze(Object.fromEntries(Object.entries(requirements).map(([k, v]) => [k, Object.freeze(v)]))),
  });
}

const baseManifestSchema = Object.freeze({
  id: 'web/app-manifest', major: 1, owner: 'agentic-gateway', operation: 'preflight',
  input: 'W3C Web App Manifest JSON or object and manifest origin URL',
  output: 'installability report, canonical manifest JSON and capability route requirements',
  mode: 'local', fidelity: 'deterministic-w3c-manifest', locality: 'device',
  features: ['installability-audit', 'scope-containment', 'separate-any-maskable-icons', 'display-override', 'file-handlers', 'share-target', 'protocol-handlers'],
  losses: [
    'static manifest audit does not verify live Service Worker fetch responses or image pixel buffers',
    'OS file, protocol and share-sheet registration remain governed by browser installation state',
  ],
  routes: ['local'], requirements: { local: ['web-standard-runtime'] },
});
const baseSchemaDigest = sha256Hex(JSON.stringify(baseManifestSchema)), defaultRevision = '0'.repeat(40);
export function createWebAppManifestDescriptor({ revision = defaultRevision } = {}) {
  return validateManifest({ ...baseManifestSchema, schemaDigest: baseSchemaDigest, revision });
}
export const webAppManifestDescriptor = createWebAppManifestDescriptor();

function runLocalManifestOperation(request = {}) {
  if (!isPlainObject(request) || typeof request.operation !== 'string') reject('PWA_MANIFEST_INVALID_OPERATION');
  switch (request.operation) {
    case 'validate': return validateWebAppManifest(request.manifest, request.options);
    case 'serialize': return { json: serializeWebAppManifest(request.manifest, request.options) };
    case 'projectCapabilities': return projectWebAppManifestCapabilities(request.manifest, request.options);
    default: reject('PWA_MANIFEST_INVALID_OPERATION');
  }
}

export function createWebAppManifestEntry(bindings = {}, { revision = defaultRevision } = {}) {
  if (!isPlainObject(bindings)) reject('PWA_MANIFEST_INVALID_BINDINGS');
  const manifest = createWebAppManifestDescriptor({ revision });
  const handler = bindings.local ?? runLocalManifestOperation;
  const invoke = typeof handler === 'function' ? handler : handler?.invoke;
  if (typeof invoke !== 'function') reject('PWA_MANIFEST_INVALID_BINDINGS');
  return Object.freeze({
    manifest,
    bindings: Object.freeze({ local: Object.freeze({ revision: manifest.revision, schemaDigest: manifest.schemaDigest, costUsd: 0, offline: true, invoke }) }),
  });
}
