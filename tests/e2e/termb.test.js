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

/* ===== 首頁「三上｜三下」 ===== */
const cards = p => p.$$eval('.lesson-card', x => x.map(c => c.dataset.lesson));
test('first visit with no B lessons shows 三上', () => withServer({}, async () => {
  const { p, errs } = await open('#/');
  await p.waitForSelector('.term-tab[data-term="1"].is-on');
  assert.equal((await cards(p)).length, 12);
  assert.equal(await p.textContent('.title.brand'), '翰林國語三年級');
  assert.equal(await p.title(), '國語三年級學習樂園');
  await p.click('.term-tab[data-term="2"]');
  await p.waitForSelector('.term-tab[data-term="2"].is-on');
  assert.equal(await p.textContent('.term-empty'), '三下的課準備中');
  assert.equal((await cards(p)).length, 0);
  assert.deepEqual(errs, []);
}));

test('first visit with an open B lesson shows 三下, choice is remembered', () => withServer({ termB: true }, async () => {
  const { p, errs } = await open('#/');
  await p.waitForSelector('.term-tab[data-term="2"].is-on');
  assert.equal(await p.getAttribute('.term-tab[data-term="2"]', 'aria-pressed'), 'true');
  assert.deepEqual(await cards(p), ['B01']);
  assert.match(await p.textContent('[data-lesson="B01"]'), /第 1 課.*測試下學期/);
  await p.click('.term-tab[data-term="1"]');
  await p.waitForSelector('.term-tab[data-term="1"].is-on');
  assert.equal((await cards(p)).length, 12);
  /* 重新打開網站（第一次進首頁會先問「你是誰」，所以從課次頁進來再回首頁） */
  await p.goto(BASE + '#/L01'); await p.reload(); await p.waitForSelector('.lc-card');
  await p.evaluate(() => { location.hash = '#/'; }); await p.waitForSelector('.lesson-card');
  assert.equal(await p.evaluate(() => H3A.store.get('term')), 1);
  await p.waitForSelector('.term-tab[data-term="1"].is-on');
  await p.click('[data-lesson="L03"]');
  await p.waitForFunction(() => location.hash === '#/L03');
  assert.deepEqual(errs, []);
}));

/* 已經在用的裝置：三上、三下各自的星星（恐龍食物）都在，不會互蓋 */
test('old progress survives', () => withServer({ termB: true }, async () => {
  const { p } = await open('#/L01');
  await p.evaluate(() => { H3A.session.saveStars('bear', 'L01', 'vocab', 3); H3A.session.saveStars('bear', 'B01', 'vocab', 1); });
  await p.reload(); await p.waitForSelector('.lc-card');
  const lit = () => p.$$eval('.lc-card', cs => { const c = cs.find(x => x.querySelector('[data-activity="vocab"]')); return c.querySelectorAll('.food.on').length; });
  assert.equal(await lit(), 3);
  await p.evaluate(() => { location.hash = '#/B01'; }); await p.waitForSelector('[data-activity="vocab"]');
  await p.waitForFunction(() => /測試下學期/.test(document.querySelector('.topbar .title').textContent));
  assert.equal(await lit(), 1);
}));

test('feedback badge still on the right card', () => withServer({ termB: true }, async srv => {
  srv.speech.push({ id: 'sp-b1', ts: new Date().toISOString(), student: 'bear', place: 'home', lesson: 'B01', activity: 'sentence', qid: 'v-玻璃',
    prompt: '用玻璃說一句話', said: '窗戶是玻璃做的', status: 'ok', teacherNote: '很好', gradedAt: new Date().toISOString() });
  const { p } = await open('#/');
  await p.waitForSelector('.lesson-card[data-lesson="B01"] .fb-badge >> text=老師已批改');
  await p.click('.term-tab[data-term="1"]'); await p.waitForSelector('.term-tab[data-term="1"].is-on');
  await p.waitForTimeout(300);
  assert.equal(await p.$$eval('.lesson-card .fb-badge', x => x.length), 0);
}));
