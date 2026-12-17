/** Limits are product policy, not marketplace requirements. Strings use UTF-16 code units. */
export const LIMITS = Object.freeze({
  payloadBytes: 5242880,
  jobs: 500,
  results: 50,
  description: 20000,
  title: 300,
  url: 4096,
  skills: 200,
  history: 10000,
  terms: 50,
  termLength: 160,
  depth: 20,
  outputBytes: 5242880,
});
/** Validate a JSON-compatible value without invoking accessors; then measure serialized UTF-8 bytes. */
export function inspectPayload(root, limits = LIMITS) {
  const active = new WeakSet();
  let estimate = 0;
  const walk = (value, depth) => {
    if (depth > limits.depth) return 'INVALID_JSON';
    if (typeof value === 'string') {
      estimate += Buffer.byteLength(value, 'utf8');
      return estimate > limits.payloadBytes ? 'PAYLOAD_TOO_LARGE' : null;
    }
    if (typeof value === 'number' && !Number.isFinite(value))
      return 'INVALID_JSON';
    if (
      value === null ||
      typeof value === 'boolean' ||
      typeof value === 'number' ||
      value === undefined
    )
      return null;
    if (typeof value !== 'object') return 'INVALID_JSON';
    if (active.has(value)) return 'INVALID_JSON';
    const proto = Object.getPrototypeOf(value);
    if (
      proto !== Object.prototype &&
      proto !== Array.prototype &&
      proto !== null
    )
      return 'INVALID_JSON';
    active.add(value);
    for (const [key, descriptor] of Object.entries(
      Object.getOwnPropertyDescriptors(value),
    )) {
      if (!('value' in descriptor)) return 'INVALID_JSON';
      if (!descriptor.enumerable && typeof descriptor.value === 'function')
        return 'INVALID_JSON';
      if (!descriptor.enumerable) continue;
      estimate += Buffer.byteLength(key, 'utf8');
      if (estimate > limits.payloadBytes) return 'PAYLOAD_TOO_LARGE';
      const invalid = walk(descriptor.value, depth + 1);
      if (invalid) return invalid;
    }
    active.delete(value);
    return null;
  };
  try {
    const invalid = walk(root, 0);
    if (invalid) return invalid;
    return Buffer.byteLength(JSON.stringify(root), 'utf8') > limits.payloadBytes
      ? 'PAYLOAD_TOO_LARGE'
      : null;
  } catch {
    return 'INVALID_JSON';
  }
}
