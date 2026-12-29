// Read the same local cooking log as the recipe page, independent of recipe revisions.
export function readLocal(key: string) {
  try { return localStorage.getItem('cookbook:' + key); } catch { return null; }
}
export function saveLocal(key: string, value: string) {
  try { localStorage.setItem('cookbook:' + key, value); }
  catch { return false; }
  return true;
}
export function lastCooked(id: string): string {
  try { return JSON.parse(readLocal('cooked:' + id) || '[]').at(-1) || ''; }
  catch { return ''; }
}
export const favourite = (id: string) => readLocal('favourite:' + id) === 'yes';
export const rating = (id: string) => Number(readLocal('rating:' + id)) || 0;
