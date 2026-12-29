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
  await p.waitForSelector('.term-tab[data-term="L"].is-on');
  assert.equal((await cards(p)).length, 12);
  assert.equal(await p.textContent('.title.brand'), '翰林國語三年級');
  assert.equal(await p.title(), '國語三年級學習樂園');
  await p.click('.term-tab[data-term="B"]');
  await p.waitForSelector('.term-tab[data-term="B"].is-on');
  assert.equal(await p.textContent('.term-empty'), '三下的課準備中');
  assert.equal((await cards(p)).length, 0);
  assert.deepEqual(errs, []);
}));

test('first visit with an open B lesson shows 三下, choice is remembered', () => withServer({ termB: true }, async () => {
  const { p, errs } = await open('#/');
  await p.waitForSelector('.term-tab[data-term="B"].is-on');
  assert.equal(await p.getAttribute('.term-tab[data-term="B"]', 'aria-pressed'), 'true');
  assert.deepEqual(await cards(p), ['B01']);
  assert.match(await p.textContent('[data-lesson="B01"]'), /第 1 課.*測試下學期/);
  await p.click('.term-tab[data-term="L"]');
  await p.waitForSelector('.term-tab[data-term="L"].is-on');
  assert.equal((await cards(p)).length, 12);
  /* 重新打開網站（第一次進首頁會先問「你是誰」，所以從課次頁進來再回首頁） */
  await p.goto(BASE + '#/L01'); await p.reload(); await p.waitForSelector('.lc-card');
  await p.evaluate(() => { location.hash = '#/'; }); await p.waitForSelector('.lesson-card');
  assert.equal(await p.evaluate(() => H3A.store.get('term').t), 'L');
  await p.waitForSelector('.term-tab[data-term="L"].is-on');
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
  await p.click('.term-tab[data-term="L"]'); await p.waitForSelector('.term-tab[data-term="L"].is-on');
  await p.waitForTimeout(300);
  assert.equal(await p.$$eval('.lesson-card .fb-badge', x => x.length), 0);
}));

/* ===== 恐龍分學期 ===== */
/* 放好 bear（或別人）的恐龍：fed 是 { 課次: [三隻的成長點數] } */
async function setPets(p, who, fed) {
  await p.evaluate(([who, fed]) => {
    const all = H3A.petsUi.load(who);
    Object.keys(fed).forEach(id => { const s = H3A.pets.lessonState(all, id); s.fed = fed[id]; all[id] = s; });
    H3A.petsUi.save(who, all);
  }, [who, fed]);
}
test('B lessons hatch term-2 dinosaurs', () => withServer({ termB: true }, async () => {
  const { p } = await open('#/L01');
  assert.deepEqual(await p.evaluate(() => [DinoBook.info('L01', 0).index, DinoBook.info('B01', 0).index]), [0, 36]);
}));

/* 老師要求：三上、三下的恐龍不要放在同一頁（往下找太久），上方切換學期，跟首頁同一個選擇 */
const petIds = p => p.$$eval('.pet-lesson', x => x.map(e => e.id));
test('pets page shows one term at a time', () => withServer({ termB: true }, async () => {
  const { p, errs } = await open('#/L01');
  await setPets(p, 'bear', { L01: [40, 0, 0], B01: [40, 40, 0] });
  await p.evaluate(() => { location.hash = '#/pets'; });
  await p.waitForSelector('.pet-term-tabs .term-tab[data-term="B"].is-on');
  assert.deepEqual(await petIds(p), ['pets-B01']);
  assert.match(await p.textContent('.pet-count'), /三下已經養大 2 \/ 3 隻/);
  await p.click('.pet-term-tabs .term-tab[data-term="L"]');
  await p.waitForSelector('.pet-term-tabs .term-tab[data-term="L"].is-on');
  assert.equal((await petIds(p)).length, 12); assert.equal((await petIds(p))[0], 'pets-L01');
  assert.match(await p.textContent('.pet-count'), /三上已經養大 1 \/ 36 隻/);
  /* 跟首頁是同一個選擇 */
  assert.equal(await p.evaluate(() => H3A.store.get('term').t), 'L');
  assert.deepEqual(errs, []);
}));

test('opening dinos from a lesson shows that lesson\'s term', () => withServer({ termB: true }, async () => {
  const { p } = await open('#/L01');
  await p.evaluate(() => { H3A.store.set('term', { t: 1, b: 1 }); location.hash = '#/pets/B01'; });
  await p.waitForSelector('.pet-term-tabs .term-tab[data-term="B"].is-on');
  assert.deepEqual(await petIds(p), ['pets-B01']);
}));

test('no B lessons → no term tabs on the pets page', () => withServer({}, async () => {
  const { p } = await open('#/pets');
  await p.waitForSelector('.pet-lesson');
  assert.equal(await p.$('.pet-term-tabs'), null);
  assert.equal((await petIds(p)).length, 12);
  assert.match(await p.textContent('.pet-count'), /已經養大 0 \/ 36 隻/);
}));

test('friends count both terms', () => withServer({ termB: true }, async srv => {
  const { p } = await open('#/L01', { student: 'cat' });
  await setPets(p, 'cat', { L01: [40, 12, 0], B01: [12, 0, 0] });
  await p.waitForFunction(() => JSON.parse(localStorage.getItem('h3a.pets.cat.sent') || '0') > 0, null, { timeout: 8000 });
  /* 學校的電子白板（全班模式）：照 pets.test.js 的進法 */
  const q = await (await browser.newContext()).newPage();
  await q.addInitScript(() => localStorage.setItem('h3a.settings', JSON.stringify({ mode: 'class', zhuyin: false })));
  await q.goto(BASE + '#/pets');
  if (await q.waitForSelector('.picker-card[data-student="class"]', { timeout: 3000 }).catch(() => null)) await q.click('.picker-card[data-student="class"]');
  await q.waitForSelector('.friend-card[data-student="cat"]');
  assert.equal(await q.textContent('.friend-card[data-student="cat"] .friend-n'), '孵出 3 隻　🏅 養大 1 隻');
}));

test('home roams dinos from both terms', () => withServer({ termB: true }, async () => {
  const { p } = await open('#/L01');
  await setPets(p, 'bear', { L01: [20, 0, 0], B01: [12, 0, 0] });
  await p.evaluate(() => { location.hash = '#/'; });
  await p.waitForSelector('.roam-dino');
  assert.equal(await p.$$eval('.roam-dino', x => x.length), 2);
}));

/* ===== 學習單分學期 ===== */
const plain = t => t.replace(/[\uDB40-\uDBFF][\uDC00-\uDFFF]/g, '');
async function sheet(p, id) {
  await p.evaluate(id => { location.hash = '#/worksheet/' + id; }, id);
  await p.waitForFunction(id => { const s = document.querySelector('.ws-lesson'); return s && s.value === id && document.querySelector('.ws-title'); }, id);
  return plain(await p.innerText('.ws-title'));
}
test('worksheet title says the term', () => withServer({ termB: true }, async () => {
  const { p, errs } = await open('#/L01');
  assert.match(await sheet(p, 'L01'), /^三年級上學期\s*第 1 課/);
  const b = await sheet(p, 'B01');
  assert.match(b, /^三年級下學期\s*第 1 課/); assert.match(b, /測試下學期/);
  assert.deepEqual(errs, []);
}));
test('lesson select is grouped by term', () => withServer({ termB: true }, async () => {
  const { p } = await open('#/L01'); await sheet(p, 'L01');
  assert.deepEqual(await p.$$eval('.ws-lesson optgroup', x => x.map(g => g.label)), ['三上', '三下']);
}));
test('lesson select has only 三上 without B lessons', () => withServer({}, async () => {
  const { p } = await open('#/L01'); await sheet(p, 'L01');
  assert.deepEqual(await p.$$eval('.ws-lesson optgroup', x => x.map(g => g.label)), ['三上']);
}));
test('title fits one line with zhuyin', () => withServer({ termB: true }, async () => {
  const { p } = await open('#/L01'); await sheet(p, 'L10');
  await p.locator('.ws-check', { hasText: '印注音' }).locator('input').check();
  /* 數標題排成幾行：每個字的位置，直書看左右、橫式看上下，相差超過 15px 就是另一行 */
  const lines = () => p.evaluate(() => {
    const t = document.querySelector('.ws-title'), v = getComputedStyle(t).writingMode.startsWith('vertical');
    const pos = [], w = document.createTreeWalker(t, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) for (let k = 0; k < n.length; k++) {
      if (!n.data[k].trim()) continue;
      const r = document.createRange(); r.setStart(n, k); r.setEnd(n, k + 1); const b = r.getBoundingClientRect();
      if (b.width) pos.push(v ? b.left + b.width / 2 : b.top + b.height / 2);
    }
    pos.sort((a, b) => a - b);
    return pos.filter((x, i) => i === 0 || x - pos[i - 1] > 15).length;
  });
  await p.waitForTimeout(300);
  assert.equal(await lines(), 1, '直書標題換行了');
}));

/* ===== 老師後台分學期 ===== */
test('teacher dashboard filters by term', () => withServer({ termB: true }, async srv => {
  const { p, errs } = await open('#/L01');
  await p.evaluate(() => Promise.all(['L02', 'B01'].map((l, i) => H3A.api.call('submit', { record: { id: 'r-' + l, ts: new Date().toISOString(), student: 'bear', place: 'home',
    lesson: l, activity: 'vocab', items: [{ q: 'v-玻璃', result: 'first', wrong: [] }], firstTryRate: 1, score: null, stars: 3, durationSec: 30 } }))));
  srv.speech.push({ id: 'sp-b1', ts: new Date().toISOString(), student: 'bear', place: 'home', lesson: 'B01', activity: 'sentence', qid: 'v-玻璃',
    prompt: '用玻璃說一句話', said: '窗戶是玻璃做的', status: 'pending', teacherNote: '', gradedAt: '' });
  await p.evaluate(() => { location.hash = '#/teacher'; });
  await p.fill('input[type=password]', 'teacher-pass'); await p.click('button[type=submit]');
  const count = async n => p.waitForFunction(n => [...document.querySelectorAll('h2')].some(h => h.textContent === '作答紀錄（' + n + ' 筆）'), n);
  const term = p.locator('select[aria-label="學期"]');
  await term.waitFor();
  assert.equal(await term.inputValue(), 'B', '三下有開放的課：預設三下');
  await count(1);
  await term.selectOption(''); await count(2);
  await term.selectOption('L'); await count(1);
  await term.selectOption('B'); await count(1);
  await p.waitForSelector('.speech-q');
  assert.match(await p.textContent('.speech-q'), /^三下 第 1 課/);
  await term.selectOption('L');
  await p.waitForFunction(() => !document.querySelector('.speech-q'));
  assert.deepEqual(errs, []);
}));

/* 檢查後修正：點了還沒有課的三下，這次看得到「準備中」；下次打開網站回到三上 */
test('tapping an empty 三下 shows 準備中 now, next visit is back on 三上', () => withServer({}, async () => {
  const { p } = await open('#/');
  await p.click('.term-tab[data-term="B"]');
  await p.waitForSelector('.term-empty');
  await p.goto(BASE + '#/L01'); await p.reload(); await p.waitForSelector('.lc-card');
  await p.evaluate(() => { location.hash = '#/'; });
  await p.waitForSelector('.term-tab[data-term="L"].is-on');
  assert.equal((await cards(p)).length, 12);
}));

/* 真的三下第 1 課：還沒開放，首頁看不到；老師用 ?preview=1 預覽，練習頁也進得去 */
test('real B01: closed for students, teacher preview opens it', () => withServer({ realB: true, publicText: true }, async () => {
  const { p, errs } = await open('#/');
  await p.waitForSelector('.lesson-card');
  await p.evaluate(() => { location.hash = '#/B01'; });
  await p.waitForFunction(() => location.hash === '#/');
  await p.evaluate(() => { location.hash = '#/B01?preview=1'; });
  await p.waitForSelector('[data-activity="vocab"]');
  assert.match(await p.textContent('.topbar .title'), /第 1 課 拔不起來的筆/);
  await p.evaluate(() => { location.hash = '#/B01/vocab'; });
  await p.waitForFunction(() => /^#\/B01\/vocab/.test(location.hash));
  await p.waitForTimeout(300);
  assert.match(await p.evaluate(() => location.hash), /^#\/B01\/vocab/);
  assert.deepEqual(errs, []);
}));
