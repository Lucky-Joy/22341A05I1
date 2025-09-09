
export function normalizeUrl(url) {
  let u = url.trim();
  if (!/^https?:\/\//i.test(u)) {
    u = 'https://' + u;
  }
  return u;
}

export function isValidUrl(url) {
  try {
    const u = new URL(normalizeUrl(url));
    return ['http:', 'https:'].includes(u.protocol);
  } catch {
    return false;
  }
}

export function isValidMinutes(v) {
  if (v === '' || v === null || v === undefined) return true; // optional
  const n = Number(v);
  return Number.isInteger(n) && n > 0 && n <= 24 * 60; // limit to 1 day
}

export function isValidCode(code) {
  if (!code) return true; // optional
  const re = /^[A-Za-z0-9_-]{3,20}$/;
  return re.test(code);
}
