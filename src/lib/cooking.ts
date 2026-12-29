import { rating, saveLocal } from './personal';

export function setupCooking(article: HTMLElement, boxes: HTMLInputElement[], exit: () => void) {
  const get = (id: string) => document.getElementById(id)!;
  const prep = boxes.filter(b => b.dataset.check?.startsWith('i:'));
  const checks = boxes.filter(b => b.dataset.check?.startsWith('s:'));
  const steps = checks.map(b => b.closest('li')!);
  const dock = article.querySelector<HTMLElement>('.dock')!;
  const pager = article.querySelector<HTMLElement>('.pager')!;
  const timers = get('timers') as HTMLDialogElement;
  const links = [...timers.querySelectorAll<HTMLButtonElement>('.timer-link')];
  let cooking = false, running = false, single = false, index = 0;
  const firstPending = () => Math.max(0, checks.findIndex(b => !b.checked));
  const jump = (el: HTMLElement) => {
    el.tabIndex = -1;
    el.focus({preventScroll:true});
    el.scrollIntoView({block:'start'});
  };
  const update = () => {
    const ready = prep.filter(b => b.checked).length;
    const done = checks.filter(b => b.checked).length;
    (get('prep-bar') as HTMLProgressElement).value = ready;
    get('ready').textContent = get('prep-count').textContent = ready + '/' + prep.length;
    get('done').textContent = done + '/' + checks.length;
    get('method-count').textContent = done + ' of ' + checks.length + ' done';
    pager.hidden = !single;
    get('focus-step').setAttribute('aria-pressed', String(single));
    get('focus-step').textContent = single ? 'Show all steps' : 'One step at a time';
    get('position').textContent = (index + 1) + ' / ' + checks.length;
    (get('previous-step') as HTMLButtonElement).disabled = index === 0;
    get('next-step').textContent = index === steps.length - 1 ? 'Finish' : checks[index].checked ? 'Next' : 'Done & next';
    const active = single ? index : checks.findIndex(b => !b.checked);
    steps.forEach((li, n) => {
      li.classList.toggle('other-step', single && n !== index);
      li.classList.toggle('current-step', n === active && (single || cooking));
    });
  };
  const showMethod = () => jump(single || firstPending() === 0 ? get('method') : steps[firstPending()]);
  const showIngredients = () => {
    get('ingredients').scrollTop = 0;
    jump(get('ingredients'));
  };
  boxes.forEach(b => b.addEventListener('change', update));
  get('reset').addEventListener('click', () => { index = 0; update(); });
  get('tips')?.addEventListener('click', () => {
    get('tips').setAttribute('aria-pressed', String(get('ingredients').classList.toggle('show-tips')));
  });
  get('focus-step').onclick = () => {
    single = !single;
    if (single) index = firstPending();
    update();
    jump(get('method'));
  };
  get('previous-step').onclick = () => { index--; update(); jump(get('method')); };
  get('next-step').onclick = () => {
    if (!checks[index].checked) checks[index].click();
    if (index < steps.length - 1) {
      index++;
      update();
      jump(get('method'));
    } else {
      single = false;
      update();
      jump(checks.every(b => b.checked) ? get('dobar-tek') : steps[firstPending()]);
    }
  };
  get('jump-prep').onclick = showIngredients;
  get('jump-steps').onclick = showMethod;
  get('exit-cook').onclick = exit;
  if (links.length) get('open-timers').onclick = () => timers.showModal();
  links.forEach(link => link.onclick = () => {
    timers.close();
    index = Number(link.dataset.index);
    update();
    jump(steps[index]);
  });
  function syncDock() {
    dock.hidden = !cooking && !running;
    get('exit-cook').hidden = !cooking;
    document.body.classList.toggle('has-dock', !dock.hidden);
  }
  const id = article.dataset.recipe!;
  const stars = [...article.querySelectorAll<HTMLButtonElement>('[data-rating]')];
  function renderRating() {
    const value = rating(id);
    stars.forEach((star, i) => {
      star.textContent = i < value ? '★' : '☆';
      star.setAttribute('aria-pressed', String(i + 1 === value));
    });
    get('clear-rating').hidden = !value;
  }
  function rate(n: number) {
    if (!saveLocal('rating:' + id, String(n))) alert('Allow site storage to save ratings on this device.');
    renderRating();
  }
  stars.forEach((star, i) => star.onclick = () => rate(i + 1));
  get('clear-rating').onclick = () => rate(0);
  renderRating();
  update();
  return {
    mode(on: boolean) {
      cooking = on;
      if (!on) single = false;
      update();
      syncDock();
      if (!on) jump(article);
      else if (prep.every(b => b.checked)) showMethod();
      else showIngredients();
    },
    timers(buttons: HTMLButtonElement[]) {
      const active = buttons.filter(b => b.matches('.running,.done'));
      running = !!active.length;
      const first = active.find(b => b.classList.contains('done')) ?? active[0];
      get('countdown').textContent = first ? first.textContent + (active.length > 1 ? ' +' + (active.length-1) : '') : String(buttons.length);
      links.forEach((link, n) => {
        link.querySelector('strong')!.textContent = buttons[n].textContent;
        link.classList.toggle('live', active.includes(buttons[n]));
      });
      syncDock();
    }
  };
}
