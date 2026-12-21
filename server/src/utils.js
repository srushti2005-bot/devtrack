// Copy only allowed fields, so a client can never set `owner` or `_id`.
export const pick = (source = {}, keys) =>
  Object.fromEntries(keys.filter((k) => source[k] !== undefined).map((k) => [k, source[k]]));
