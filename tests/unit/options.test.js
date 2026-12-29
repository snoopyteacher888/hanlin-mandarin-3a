/* 老師要求：正確答案不能老是最長的那一句（學生會靠長短猜）。
   每一題的選項長度要差不多，錯的選項有的比答案長、有的比答案短 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const DATA = path.join(__dirname, '../../data');
const len = s => [...String(s).replace(/[^\p{L}\p{N}]/gu, '')].length;
const text = o => typeof o === 'string' ? o : Array.isArray(o) ? o[0] : o.text;

/* [{ id, kind, right:[...], wrong:[...] }]：理解提問、單元測驗、地圖最後一題、選選看、文體訓練的選擇題、句型看圖接句子 */
function questions() {
  const out = [];
  /* 三上是 lesson01，其他冊前面加字母（lessonB01、lessonS01……） */
  for (const f of fs.readdirSync(DATA).filter(f => /^lesson[BESWX]?\d\d\.text\.js$/.test(f)).sort()) {
    const m = f.match(/^lesson([BESWX]?)(\d\d)/), id = (m[1] || 'L') + m[2];
    global.window = {}; require(path.join(DATA, f)); const t = window.H3A_TEXT[id]; delete global.window;
    const w = require(path.join(DATA, f.replace('text', 'words')));
    const choice = (kind, q) => out.push({ id: id + ' ' + q.id, kind, right: [text(q.options[q.answer])], wrong: q.options.filter((_, i) => i !== q.answer).map(text) });
    (t.quiz || []).concat(t.testExtra || []).filter(q => !q.type && q.options).forEach(q => choice('理解', q));
    if (t.storyMap && t.storyMap.tail) choice('地圖', t.storyMap.tail);
    for (const [k, c] of Object.entries(w.talkChoices || {})) out.push({ id: id + ' ' + k, kind: '選選看', right: c.good, wrong: c.bad });
    for (const s of (t.genre && t.genre.steps) || []) if (s.type === 'choice') for (const it of s.items) out.push({ id: id + ' ' + it.id, kind: '文體', right: [it.options[0]], wrong: it.options.slice(1).map(text) });
    for (const p of w.pattern || []) for (const m of p.match || []) out.push({ id: id + ' ' + m.id, kind: '句型', right: [m.options[0]], wrong: m.options.slice(1) });
  }
  return out;
}

/* 課文檔只能載入一次，先整理好 */
const ALL = questions();

test('每一題：選項長度差不多，答案不會比錯的都長或都短', () => {
  const bad = [];
  for (const q of ALL) {
    const a = q.right.map(len), w = q.wrong.map(len), all = a.concat(w);
    const hi = Math.max(...all), lo = Math.min(...all);
    const why = [];
    if (hi - lo > (hi <= 7 ? 3 : 4)) why.push('長短差太多');
    if (Math.max(...a) > Math.max(...w) + 1) why.push('答案最長');
    if (Math.min(...a) < Math.min(...w) - 1) why.push('答案最短');
    const set = q.right.concat(q.wrong);
    if (new Set(set).size !== set.length) why.push('選項重複');
    if (why.length) bad.push(`${q.id} ${why.join('、')}（答 ${a.join('/')}　錯 ${w.join('/')}）`);
  }
  assert.equal(bad.length, 0, bad.length + ' 題：\n' + bad.join('\n'));
});

test('每一冊：答案是最長或最短的題目都不超過三成（猜長短猜不到）', () => {
  const bad = [];
  for (const book of [...new Set(ALL.map(q => q.id[0]))]) {
    const qs = ALL.filter(q => q.id[0] === book && q.right.length === 1);
    const longest = qs.filter(q => len(q.right[0]) > Math.max(...q.wrong.map(len))).length;
    const shortest = qs.filter(q => len(q.right[0]) < Math.min(...q.wrong.map(len))).length;
    if (longest > qs.length * 0.3) bad.push(`${book} 最長 ${longest}／${qs.length}`);
    if (shortest > qs.length * 0.3) bad.push(`${book} 最短 ${shortest}／${qs.length}`);
  }
  assert.deepEqual(bad, []);
});

/* 說說看的錯答要像同學真的會說的回答：不靠重複同一句話拉長，也不是「不知道」就交差 */
test('說說看：錯答像真的回答（不重複拉長、不是不知道）', () => {
  const repeats = s => {
    const p = s.replace(/[^\p{L}\p{N}]/gu, '');
    for (let i = 0; i + 3 <= p.length; i++) if (p.indexOf(p.slice(i, i + 3), i + 3) >= 0) return true;
    return false;
  };
  const bad = [];
  for (const q of ALL.filter(q => q.kind === '選選看'))
    for (const s of q.wrong) if (repeats(s) || /^(不知道|不清楚)/.test(s)) bad.push(q.id + ' ' + s);
  assert.equal(bad.length, 0, bad.length + ' 句：\n' + bad.join('\n'));
});
