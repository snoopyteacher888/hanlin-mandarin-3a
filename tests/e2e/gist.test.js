// 端對端測試：大意小偵探（第 11 課試玩版）：抓重點 → 組大意 → 猜心裡話
const test = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { start, dragTo } = require('./server.js');
global.window = {}; require('../../data/lesson11.text.js'); const GIST = global.window.H3A_TEXT.L11.gist; delete global.window;

const PORT = 8317, BASE = `http://localhost:${PORT}/`;
let srv, browser;
test.before(async () => { srv = await start(PORT, { publicText: true }); browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', headless: false, args: ['--headless=new'] }); });
test.after(async () => { await browser.close(); await srv.close(); });

async function page() {
  const p = await (await browser.newContext({ viewport: { width: 1000, height: 800 } })).newPage();
  p.errors = []; p.on('pageerror', e => p.errors.push(e.message));
  await p.addInitScript(() => {
    try { localStorage.setItem('h3a.settings', JSON.stringify({ zhuyin: false })); } catch (e) {}
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { getVoices: () => [{ lang: 'zh-TW', name: 'M' }], cancel() {}, speak(u) { setTimeout(() => u.onend && u.onend(), 5); } } });
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { configurable: true, writable: true, value: function (t) { this.text = t; } });
  });
  return p;
}
const items = [].concat(GIST.point, GIST.build, GIST.heart);
const clean = s => s.replace(/\uDB40[\uDC00-\uDFFF]/g, '');
/* 畫面上這一題是哪一題、第幾個選項是答案或錯的 */
async function current(p) {
  await p.waitForSelector('.option:not([disabled])');
  const shown = (await p.$$eval('.option .option-text', x => x.map(e => e.textContent))).map(clean);
  const it = items.find(i => i.options.every(o => shown.includes(Array.isArray(o) ? o[0] : o)));
  assert.ok(it, '找不到這一題：' + shown.join('／'));
  return { it, right: shown.indexOf(it.options[0]), wrong: shown.findIndex(t => t !== it.options[0]), shown };
}
async function answer(p, index) {
  const sel = `.option[data-index="${index}"]`;
  if (await p.$('.drop-slot')) await dragTo(p, sel, '.drop-slot'); else await p.click(sel);
}

test('只有第 11 課的課次頁有大意小偵探', async () => {
  const p = await page(); await p.goto(BASE + '#/L11?s=bear');
  await p.waitForSelector('[data-activity="gist"]');
  await p.goto(BASE + '#/L01?s=bear');
  await p.waitForSelector('[data-activity="quiz"]');
  assert.equal(await p.$$eval('[data-activity="gist"]', x => x.length), 0);
  assert.deepEqual(p.errors, []);
});

test('答錯會說為什麼不對，三步做完送出紀錄', async () => {
  const p = await page(); await p.goto(BASE + '#/L11/gist?s=bear');
  await p.waitForSelector('.step-tab.now');
  assert.deepEqual((await p.$$eval('.step-tab', x => x.map(e => e.dataset.step))), ['point', 'build', 'heart']);
  /* 第一題先答錯 */
  const first = await current(p);
  const wrongText = first.shown[first.wrong], note = first.it.options.find(o => Array.isArray(o) && o[0] === wrongText)[1];
  await answer(p, first.wrong);
  await p.waitForSelector('.feedback.hint');
  assert.ok(clean(await p.textContent('.feedback.hint .hint-text')).includes(note), note);
  await answer(p, first.right);
  let seen = 1;
  for (let guard = 0; guard < 40; guard++) {
    await p.waitForSelector('.btn-next:not([hidden]), .step-go, .result, .option:not([disabled])');
    if (await p.$('.result')) break;
    if (await p.$('.step-go')) { await p.waitForTimeout(800); await p.click('.step-go'); continue; }
    if (await p.$('.btn-next:not([hidden])')) { await p.click('.btn-next:not([hidden])'); continue; }
    const c = await current(p); await answer(p, c.right); seen++;
    await p.waitForSelector('.btn-next:not([hidden])');
  }
  await p.waitForSelector('.result');
  assert.equal(seen, items.length);
  await p.waitForTimeout(500);
  const rec = srv.posts.filter(x => x.action === 'submit' && x.record.activity === 'gist').pop();
  assert.ok(rec, '有送出紀錄');
  assert.equal(rec.record.items.length, items.length);
  assert.deepEqual(p.errors, []);
});

test('拖長句子的題目不會超出畫面（手機、平板、注音開著）', async () => {
  for (const width of [390, 820]) {
    const p = await (await browser.newContext({ viewport: { width, height: 800 } })).newPage();
    await p.goto(BASE + '#/L11/gist?step=build&s=bear');
    const outside = () => p.evaluate(() => [...document.querySelectorAll('.prompt h2, .drop-slot, .option')]
      .map(e => [e.className || e.tagName, Math.round(e.getBoundingClientRect().left), Math.round(e.getBoundingClientRect().right)])
      .filter(x => x[1] < 0 || x[2] > document.documentElement.clientWidth)
      .concat(document.documentElement.scrollWidth > document.documentElement.clientWidth ? [['整頁可以左右捲', document.documentElement.scrollWidth]] : [])
      /* 空格裡的字不能擠出框外、喇叭鈕不能壓到空格 */
      .concat([...document.querySelectorAll('.drop-slot')].filter(e => e.scrollHeight > e.clientHeight + 2).map(() => ['字擠出空格']))
      .concat([...document.querySelectorAll('.prompt .speaker, .prompt .hint-btn')].filter(b => { const a = b.getBoundingClientRect(), s = document.querySelector('.drop-slot').getBoundingClientRect(); return a.left < s.right && a.right > s.left && a.top < s.bottom && a.bottom > s.top; }).map(() => ['按鈕壓到空格'])));
    for (let k = 0; k < 3; k++) {
      await p.waitForSelector('.drop-slot'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(600);
      assert.deepEqual(await outside(), [], width + ' 第 ' + (k + 1) + ' 題');
      const c = await current(p); await answer(p, c.right);
      await p.waitForSelector('.btn-next:not([hidden])'); await p.waitForTimeout(400);
      assert.deepEqual(await outside(), [], width + ' 第 ' + (k + 1) + ' 題答完');
      await p.click('.btn-next:not([hidden])');
    }
  }
});
