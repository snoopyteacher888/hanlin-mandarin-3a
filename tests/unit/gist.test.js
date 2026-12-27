/* 大意小偵探（老師要求：學生不會統整大意、看不懂課文背後的意思）。
   題目跟理解提問一樣放在課文檔（data/lessonNN.text.js）的 gist；字詞資料檔只記 gist: true（讓課次頁出現卡片） */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const RG = require('../../assets/core/reviewgen.js');
const DATA = path.join(__dirname, '../../data');

global.window = {};
fs.readdirSync(DATA).filter(f => f.endsWith('.text.js')).forEach(f => require(path.join(DATA, f)));
const TEXT = global.window.H3A_TEXT; delete global.window;
const lessons = Object.values(TEXT).filter(t => t.gist);
const items = g => [].concat(g.point, g.build, g.heart);

test('第 11 課有大意小偵探', () => {
  assert.ok(TEXT.L11.gist);
});

test('有題目的課，課次頁才出現卡片（兩邊要一致）', () => {
  for (const id of Object.keys(TEXT)) {
    assert.equal(!!require(path.join(DATA, `lesson${id.slice(1)}.words.js`)).gist, !!TEXT[id].gist, id);
  }
});

test('每題：答案在第一個、錯的選項都有為什麼錯、段落號碼在課文裡', () => {
  for (const text of lessons) {
    const ids = new Set();
    for (const it of items(text.gist)) {
      assert.match(it.id, /^gd-/, it.id);
      assert.ok(!ids.has(it.id), '重複 ' + it.id); ids.add(it.id);
      assert.ok(it.options.length >= 3, it.id);
      assert.equal(typeof it.options[0], 'string', it.id + ' 第一個是答案（字串）');
      it.options.slice(1).forEach(o => assert.ok(Array.isArray(o) && o[0] && o[1], it.id + ' 錯的選項要寫 [文字, 為什麼不對]'));
      assert.ok(it.paras.length && it.paras.every(p => p >= 1 && p <= text.paragraphs.length), it.id);
      assert.ok(it.why, it.id);
    }
    /* 猜心裡話引用的句子要真的在課文裡 */
    const all = text.paragraphs.map(p => p.sentences.map(s => s.text).join('')).join('');
    text.gist.heart.filter(it => it.quote).forEach(it => assert.ok(all.includes(it.quote), it.id + ' ' + it.quote));
  }
});

test('出題：打亂後答案和每個選項的說明都跟著走', () => {
  const it = { id: 'gd-x', prompt: '哪一件最重要？', paras: [2], why: '因為這樣。', options: ['對的', ['細節', '這只是小細節'], ['亂說', '課文沒有這樣說']] };
  for (let seed = 1; seed < 20; seed++) {
    let s = seed; const r = () => (s = (s * 48271) % 2147483647) / 2147483647;
    const q = RG.gistQuestion(it, r);
    assert.equal(q.options[q.answer].text, '對的');
    assert.equal(q.options[q.answer].note, undefined);
    assert.equal(q.options.find(o => o.text === '細節').note, '這只是小細節');
    assert.equal(q.options.find(o => o.text === '亂說').note, '課文沒有這樣說');
    assert.deepEqual(q.hints.h2.para.paras, [2]);
    assert.ok(q.hints.teach.text.includes('對的') && q.hints.teach.text.includes('因為這樣'));
  }
});

test('錯題複習找得到大意小偵探的題目', () => {
  for (const it of items(TEXT.L11.gist)) assert.equal(RG.buildReviewQuestions(TEXT.L11, [it.id], Math.random)[0].id, it.id);
});
