
const KEY = 'urls_v1';

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : { urls: [] };
  } catch {
    return { urls: [] };
  }
}

function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function listUrls() {
  return load().urls;
}

export function getByCode(code) {
  return load().urls.find(u => u.code === code);
}

export function isCodeTaken(code) {
  return !!getByCode(code);
}

export function upsertUrl(rec) {
  const db = load();
  const idx = db.urls.findIndex(u => u.code === rec.code);
  if (idx >= 0) db.urls[idx] = rec;
  else db.urls.push(rec);
  save(db);
}

export function addClick(code, click) {
  const db = load();
  const idx = db.urls.findIndex(u => u.code === code);
  if (idx >= 0) {
    db.urls[idx].clicks = db.urls[idx].clicks || [];
    db.urls[idx].clicks.push(click);
    save(db);
    return true;
  }
  return false;
}

export function removeAll() {
  localStorage.removeItem(KEY);
}
