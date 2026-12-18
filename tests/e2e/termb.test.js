/* 三上／三下同站切換（老師要求）：三下的課用 B01…，首頁可以切換學期 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { start } = require('./server.js');
const PORT = 8301, BASE = `http://localhost:${PORT}/`;
let browser;
test.before(async () => { browser = await chromium.launch(); });
test.after(async () => { await browser.close(); });

/* 用學生 bear 的身分打開某一頁（跳過「你是誰」）；回傳 page 和錯誤清單 */
async function open(hash, settings) {
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 } });
  const s = JSON.stringify(Object.assign({ mode: 'student', student: 'bear', zhuyin: false }, settings || {}));
  await ctx.addInitScript(s => { if (!localStorage.getItem('h3a.settings')) localStorage.setItem('h3a.settings', s); }, s);
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '#/L01'); await p.waitForSelector('.lc-card');
  if (hash !== '#/L01') await p.evaluate(h => { location.hash = h; }, hash);
  return { p, errs };
}
async function withServer(opts, fn) { const srv = await start(PORT, opts); try { await fn(srv); } finally { await srv.close(); } }

test('B01 lesson page loads its own words file', () => withServer({ termB: true }, async () => {
  const { p, errs } = await open('#/B01');
  await p.waitForSelector('[data-activity="vocab"]');
  assert.match(await p.textContent('.topbar .title'), /第 1 課 測試下學期/);
  assert.deepEqual(errs, []);
}));

test('closed or unknown B lesson goes home', () => withServer({ termB: 'closed' }, async () => {
  const { p } = await open('#/B01');
  await p.waitForFunction(() => location.hash === '#/');
  await p.evaluate(() => { location.hash = '#/B09'; });
  await p.waitForFunction(() => location.hash === '#/');
}));

test('old L06 links still work', () => withServer({}, async () => {
  const { p, errs } = await open('#/L06');
  await p.waitForFunction(() => /第 6 課/.test(document.querySelector('.topbar .title').textContent));
  await p.waitForSelector('.lc-card');
  assert.deepEqual(errs, []);
}));
