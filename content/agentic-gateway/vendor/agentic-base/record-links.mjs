// IDs belong to the source collections. Preserve case, punctuation and Unicode exactly.
function identifier(value) {
  if (typeof value !== 'string' || !value.length || /[\uD800-\uDFFF]/u.test(value)) {
    throw new TypeError('Expected a nonempty Unicode record identifier.');
  }
  return value;
}

function endpointIndex(ids) {
  const index = new Map();
  for (const id of ids) {
    if (index.has(identifier(id))) throw new TypeError('Duplicate record identifier.');
    index.set(id, []);
  }
  return index;
}

function lookup(index, id) {
  const edges = index.get(id);
  if (!edges) throw new RangeError('Unknown relationship endpoint.');
  return edges;
}

/** Project one immutable many-to-many relation over two explicitly supplied collections. */
export function createRecordRelation({ sources, targets, links }) {
  const outgoing = endpointIndex(sources), incoming = endpointIndex(targets), seen = new Set();
  for (const { source, target, label } of links) {
    const from = lookup(outgoing, source), to = lookup(incoming, target);
    if (label !== undefined && typeof label !== 'string') throw new TypeError('Expected a text link label.');
    const identity = JSON.stringify([source, target, label]);
    if (seen.has(identity)) continue;
    seen.add(identity);
    const edge = Object.freeze(label === undefined ? { source, target } : { source, target, label });
    from.push(edge);
    to.push(edge);
  }
  for (const index of [outgoing, incoming]) for (const edges of index.values()) Object.freeze(edges);
  return Object.freeze({ from: source => lookup(outgoing, source), to: target => lookup(incoming, target) });
}

/** Encode and resolve same-document bookmarks using the host's view and parameter names. */
export function createRecordLinkCodec({ fragment, views }) {
  if (/[#?\s]/u.test(identifier(fragment))) throw new TypeError('Invalid record link fragment.');
  const prefix = '#' + encodeURIComponent(fragment) + '?', names = new Map(), params = new Map();
  for (const { view, record = view, group, requireGroup = false, filters = [] } of views) {
    if (names.has(identifier(view))) throw new TypeError('Duplicate record view.');
    if (typeof filters === 'string' || typeof filters?.[Symbol.iterator] !== 'function') {
      throw new TypeError('Expected filter parameter names.');
    }
    const fields = { record: identifier(record) };
    if (group !== undefined) fields.group = identifier(group);
    for (const [key, name] of Object.entries(fields)) {
      if (params.has(name)) throw new TypeError('Ambiguous record link parameter.');
      params.set(name, { view, key });
    }
    const filterList = [];
    for (const raw of filters) {
      const name = identifier(raw);
      if (params.has(name)) throw new TypeError('Ambiguous record link parameter.');
      params.set(name, { view, key: 'filters', filter: name });
      filterList.push(name);
    }
    if (typeof requireGroup !== 'boolean' || (requireGroup && !fields.group)) throw new TypeError('A scoped bookmark needs a group parameter.');
    names.set(view, { ...fields, requireGroup, filters: filterList, filterSet: new Set(filterList) });
  }
  function href({ view, record, group, filters } = {}) {
    const namesForView = names.get(view);
    if (!namesForView || (namesForView.requireGroup && group === undefined) || (group !== undefined && !namesForView.group)) {
      throw new TypeError('Invalid record link destination.');
    }
    if (filters !== undefined && (typeof filters !== 'object' || filters === null || Array.isArray(filters))) {
      throw new TypeError('Invalid record link destination.');
    }
    if (filters) {
      for (const key of Object.keys(filters)) {
        if (!namesForView.filterSet.has(key)) throw new TypeError('Invalid record link destination.');
      }
    }
    const search = new URLSearchParams();
    if (group !== undefined) search.set(namesForView.group, identifier(group));
    if (filters) {
      for (const name of namesForView.filters) {
        const value = Object.hasOwn(filters, name) ? filters[name] : undefined;
        if (value !== undefined) search.set(name, identifier(value));
      }
    }
    if (record !== undefined) search.set(namesForView.record, identifier(record));
    if (!search.size) throw new TypeError('Invalid record link destination.');
    return prefix + search;
  }
  function parse(hash) {
    if (typeof hash !== 'string' || !hash.startsWith(prefix)) return null;
    let destination, parsedFilters;
    const query = hash.slice(prefix.length);
    if (/[\uD800-\uDFFF]/u.test(query)) return null;
    // URLSearchParams replaces invalid UTF-8 with U+FFFD. A malformed bookmark must not open a different record.
    try { decodeURIComponent(query); } catch { return null; }
    for (const [name, value] of new URLSearchParams(query)) {
      const field = params.get(name);
      if (!field || !value || (destination && destination.view !== field.view)) return null;
      destination ??= { view: field.view };
      if (field.filter !== undefined) {
        if (parsedFilters && Object.hasOwn(parsedFilters, field.filter)) return null;
        parsedFilters ??= {};
        Object.defineProperty(parsedFilters, field.filter, { value, enumerable: true });
      } else {
        if (Object.hasOwn(destination, field.key)) return null;
        destination[field.key] = value;
      }
    }
    if (!destination || (names.get(destination.view).requireGroup && destination.group === undefined)) return null;
    if (parsedFilters) {
      const ordered = {};
      for (const name of names.get(destination.view).filters) {
        if (Object.hasOwn(parsedFilters, name)) {
          Object.defineProperty(ordered, name, { value: parsedFilters[name], enumerable: true });
        }
      }
      destination.filters = Object.freeze(ordered);
    }
    return destination;
  }
  return Object.freeze({ href, parse });
}
