import { favourite, lastCooked, rating, readLocal, saveLocal } from './personal';

const input = document.querySelector<HTMLInputElement>('#q')!;
const rows = [...document.querySelectorAll<HTMLElement>('.cat-section li')];
// Keep a marker so featured cards can return to their course in the original order.
const homes = new Map(rows.map(row => {
  const marker = document.createComment('recipe');
  row.before(marker);
  return [row, marker] as const;
}));
const params = new URLSearchParams(location.search);
const tags = new Set(params.getAll('tag'));
const flags = new Set(params.getAll('show'));
let limit = Number(params.get('limit')) || 0;
const more = document.getElementById('more-filters')!;
const filters = document.getElementById('filters')!;
const picks = document.querySelector<HTMLElement>('.picks')!;
const clear = document.getElementById('clear')!;
const view = document.getElementById('view')!;
const picker = (name: string) => {
  const select = document.querySelector<HTMLSelectElement>('#' + name)!;
  select.value = params.get(name) || '';
  if (!select.value) select.selectedIndex = 0;
  select.addEventListener('change', filter);
  return select;
};
const category = picker('category'), prep = picker('prep'), ingredient = picker('ingredient');
input.value = params.get('q') || '';
document.querySelectorAll<HTMLElement>('[data-js]').forEach(el => el.hidden = false);
let compact = readLocal('view') === 'list';
function layout() {
  document.querySelector('main')!.classList.toggle('compact', compact);
  view.textContent = compact ? 'Grid view' : 'List view';
}
layout();
view.onclick = () => {
  compact = !compact;
  saveLocal('view', compact ? 'list' : 'grid');
  layout();
};
function expand(open: boolean) {
  more.hidden = !open;
  filters.setAttribute('aria-expanded', String(open));
}
filters.onclick = () => {
  expand(more.hidden);
  if (!more.hidden) window.scrollTo(0, 0);
};
expand(!!(tags.size || prep.value || ingredient.value || flags.has('pantry')));
more.querySelector('details')!.open = !!tags.size;

function apply() {
  const words = input.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').split(/\s+/).filter(Boolean);
  const next = new URLSearchParams();
  if (input.value) next.set('q', input.value);
  for (const select of [category, prep, ingredient]) if (select.value) next.set(select.id, select.value);
  if (limit) next.set('limit', String(limit));
  flags.forEach(f => next.append('show', f));
  tags.forEach(t => next.append('tag', t));
  const extra = tags.size + Number(!!prep.value) + Number(!!ingredient.value) + Number(flags.has('pantry')) + Number(flags.has('recent') && matchMedia('(max-width:640px)').matches);
  filters.textContent = extra ? 'Filters (' + extra + ')' : 'Filters';
  clear.hidden = !next.size;
  let shown = 0;
  const personal: {row: HTMLElement; last: string; saved: boolean; stars: number}[] = [];
  for (const row of rows) {
    const d = row.dataset, id = d.id!;
    const last = lastCooked(id), saved = favourite(id), stars = rating(id);
    if (saved || last || stars >= 4) personal.push({row, last, saved, stars});
    const match = words.every(w => d.search!.includes(w))
      && (!category.value || d.category === category.value)
      && (!ingredient.value || d.ingredients!.split('|').includes(ingredient.value))
      && (!prep.value || Number(d.prep) <= Number(prep.value))
      && (!limit || Number(d.total) <= limit)
      && (!flags.has('tested') || d.tested === 'true' || !!last)
      && (!flags.has('saved') || saved)
      && (!flags.has('recent') || !!last)
      && (!flags.has('pantry') || Number(d.pantry) > 0)
      && [...tags].every(t => d.tags!.split('|').includes(t));
    row.hidden = !match;
    row.querySelector('.stars')!.textContent = stars ? '★ ' + stars : '';
    row.classList.toggle('tried', !!last);
    row.querySelector('.badge')!.textContent = d.tested === 'true' || last ? '✓ Tested' : 'Untested';
    row.querySelector('.match-note')!.textContent = flags.has('pantry') ? d.pantry + ' pantry matches' :
      flags.has('recent') && last ? 'Cooked ' + new Date(last).toLocaleDateString('en-GB') : '';
    if (match) shown++;
  }
  // Show each recipe once, even when it is featured.
  const shelf = picks.querySelector('ul')!;
  const ranked = personal.sort((a,b) => b.last.localeCompare(a.last) || Number(b.saved)-Number(a.saved) || b.stars-a.stars);
  const quick = rows.filter(r => r.dataset.tested === 'true' && Number(r.dataset.total) <= 60 && r.querySelector('img'));
  const selection = next.size ? [] : [...new Set([...ranked.map(p => p.row), ...quick])].slice(0, 4);
  for (const row of [...shelf.children] as HTMLElement[]) {
    if (!selection.includes(row)) homes.get(row)!.after(row);
  }
  selection.forEach((row, n) => {
    if (shelf.children[n] !== row) shelf.insertBefore(row, shelf.children[n] || null);
  });
  picks.querySelector('h2')!.textContent = ranked.length ? 'For you' : 'Ready in an hour or less';
  picks.hidden = !selection.length;
  document.querySelectorAll<HTMLElement>('.cat-section').forEach(section => {
    const visible = section.querySelectorAll('li:not([hidden])').length;
    section.hidden = !visible;
    section.querySelector('.cat-count')!.textContent = String(visible);
  });
  document.getElementById('count')!.textContent = shown + (shown === 1 ? ' recipe' : ' recipes');
  document.getElementById('empty')!.hidden = shown > 0;
  document.querySelector<HTMLButtonElement>('#surprise')!.disabled = !shown;
  document.querySelectorAll<HTMLElement>('.chip').forEach(b => {
    const {tag, flag, limit: minutes} = b.dataset;
    b.setAttribute('aria-pressed', String(tag ? tags.has(tag) : flag ? flags.has(flag) : Number(minutes) === limit));
  });
  const query = next.toString();
  if (location.search.slice(1) !== query) history.replaceState(null, '', location.pathname + (query ? '?' + query : ''));
}
// When filtering from deep in the catalogue, bring the first match back into view.
function filter() {
  apply();
  if (window.scrollY > 120) window.scrollTo(0, 0);
}
input.addEventListener('input', filter);
document.querySelectorAll<HTMLButtonElement>('.chip').forEach(b => b.onclick = () => {
  const {tag, flag, limit: minutes} = b.dataset;
  if (minutes) limit = Number(minutes) === limit ? 0 : Number(minutes);
  else {
    const set = tag ? tags : flags, key = (tag || flag)!;
    if (set.has(key)) set.delete(key); else set.add(key);
  }
  apply();
});
clear.onclick = () => {
  input.value = category.value = prep.value = ingredient.value = '';
  limit = 0;
  flags.clear();
  tags.clear();
  expand(false);
  apply();
};
document.addEventListener('favouriteschanged', apply);
window.addEventListener('pageshow', apply);
window.addEventListener('storage', apply);
apply();
document.getElementById('surprise')!.onclick = () => {
  const shown = rows.filter(r => !r.hidden);
  const pick = shown[Math.floor(Math.random() * shown.length)];
  if (pick) location.href = pick.querySelector('a')!.href;
};
