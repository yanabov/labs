export const load = (k, def) => {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; }
};
export const save = (k, v) => {
  try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
};
