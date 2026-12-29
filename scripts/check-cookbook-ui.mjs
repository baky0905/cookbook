// Run after npm run build. Render only the built files, without a server or external requests.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { publishedRecipes } from '../src/lib/content.mjs';

const recipes = publishedRecipes();
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const root = new URL(process.env.SITE_BASE || '/cookbook/', 'http://local.test');
  if (!root.pathname.endsWith('/')) root.pathname += '/';
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (!url.href.startsWith(root.href)) return route.abort();
    const file = path.join('dist', url.pathname.slice(root.pathname.length), url.pathname.endsWith('/') ? 'index.html' : '');
    return fs.existsSync(file) ? route.fulfill({path:file}) : route.abort();
  });
  async function visit(id) {
    await page.goto(new URL(id ? 'recipes/' + id + '/' : '', root).href);
    await page.evaluate(async () => { await document.fonts.ready; });
  }
  for (const width of [1440, 768, 320, 390]) {
    const height = width === 1440 ? 900 : 844;
    await page.setViewportSize({width,height});
    let latestBottom = 0;
    for (const id of ['', ...recipes.map(r => r.id)]) {
      await visit(id);
      const layout = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - innerWidth,
        bottom: document.getElementById('cook')?.getBoundingClientRect().bottom,
        cards: document.querySelectorAll('.cards > li:not([hidden])').length,
      }));
      assert.equal(layout.overflow, 0, 'Page overflow at ' + width + ' on ' + (id || 'home'));
      if (!id) assert.equal(layout.cards, recipes.length);
      else {
        assert(layout.bottom > 0 && layout.bottom <= height, 'Start button out of view on ' + id);
        latestBottom = Math.max(latestBottom, Math.ceil(layout.bottom));
      }
    }
    console.log(width + 'px: homepage and ' + recipes.length + ' recipes fit. Lowest start button ends at ' + latestBottom + 'px.');
  }

  const click = selector => page.locator(selector).click();
  const visible = selector => page.locator(selector).isVisible();
  const text = selector => page.locator(selector).textContent();
  await visit();
  await click('#menu');
  assert(await visible('#navigation'));
  await page.keyboard.press('Escape');
  assert(!await visible('#navigation'));
  await click('[data-limit="30"]');
  const totals = await page.locator('.cards > li:visible').evaluateAll(rows => rows.map(r => Number(r.dataset.total)));
  assert(totals.length > 0 && totals.every(n => n <= 30));
  await click('#clear');
  await click('#filters');
  await page.selectOption('#ingredient', 'minced-beef');
  await page.selectOption('#prep', '30');
  assert(await visible('[data-id="pasta-bolognese"]'));
  await click('#clear');
  await click('#view');
  await click('[data-favourite="pasta-bolognese"]');
  await click('[data-flag=saved]');
  assert.equal(await text('#count'), '1 recipe');
  await click('[data-id="pasta-bolognese"] a');
  await page.waitForURL('**/pasta-bolognese/');
  await click('[data-step="-1"]');
  assert.equal(await text('#step-meat .ref:first-of-type .qty'), '340 g');
  assert.equal(await text('#step-pancetta .step-amounts b'), '57.5 g');
  assert.equal(await text('#step-sweat .qty'), '1 pinch');
  await click('#cook');
  await click('#tips');
  assert(await visible('.ingredient:first-of-type .norway'));
  await click('[data-check="i:beef"]');
  assert.equal(await text('#ready'), '1/21');
  await click('#jump-steps');
  await click('#focus-step');
  await click('[data-timer=meat]');
  await click('#next-step');
  assert.equal(await text('#done'), '1/10');
  assert(await visible('#step-chop'));
  assert(!await visible('#step-meat'));
  await click('#open-timers');
  await click('.timer-link.live');
  assert(await visible('#step-meat'));
  await page.emulateMedia({media:'print'});
  assert(await visible('#step-chop'));
  await page.emulateMedia({media:'screen'});
  await click('#exit-cook');
  await page.reload();
  assert(await visible('.dock'));
  await click('[data-timer=meat]');
  assert(!await visible('.dock'));
  await click('[data-rating="4"]');
  await click('#cooked');
  await visit();
  assert(await visible('.picks [data-id="pasta-bolognese"]'));
  assert(await visible('main.compact'));
  await click('#filters');
  await click('.mobile-recent');
  assert.equal(await text('#count'), '1 recipe');
  assert.equal(await text('[data-id="pasta-bolognese"] .stars'), '★ 4');
  assert.deepEqual(errors, []);
  console.log('Navigation, personalisation, scaling, cooking, timers and print passed.');
} finally {
  await browser.close();
}
