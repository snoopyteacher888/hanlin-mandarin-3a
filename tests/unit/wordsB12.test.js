const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'); const path = require('node:path');
const { validateWords } = require('../../assets/core/wordsschema.js');
const { validateLesson } = require('../../assets/core/lessonschema.js');
const { locate } = require('../../assets/core/locate.js');
const W = require('../../data/lessonB12.words.js');
const L = (() => { const w = {}; new Function('window', fs.readFileSync(path.join(__dirname, '../../data/lessonB12.text.js'), 'utf8'))(w); return w.H3A_TEXT.B12; })();

const pendingImgs = (() => {
  const md = fs.readFileSync(path.join(__dirname, '../../docs/image-list.md'), 'utf8');
  return md.split(/\n## /).filter(sec => sec.split('\n')[0].includes('待生成'))
    .flatMap(sec => [...sec.matchAll(/`([a-z0-9-]+\.png)`/g)].map(m => m[1]));
})();
const imgOk = f => fs.existsSync(path.join(__dirname, '../../images/B12', f)) || pendingImgs.includes(f);

test('三下第 12 課字詞資料格式正確', () => { assert.deepEqual(validateWords(W), []); });
test('三下第 12 課 20 個生字都在課本語詞裡，生字語詞一字一個', () => {
  assert.equal(W.hanzi.map(h => h.char).join(''), '夏聊錶幻糕跌央鼠咦槌賽鶴刺蝟牌后脾令夢兵');
  const words = W.vocab.map(v => v.word).join('');
  W.hanzi.forEach(h => assert.ok(words.includes(h.char), h.char));
  assert.equal(W.charwords.map(c => c.char).join(''), W.hanzi.map(h => h.char).join(''));
  W.hanzi.forEach(h => assert.ok(h.parts.length && h.story && h.sentence.includes(h.char), h.id));
});
test('三下第 12 課生字挖空、線索不說答案', () => {
  for (const h of W.hanzi) { assert.ok(h.words.includes(h.cloze.replace('＿', h.char)), h.id); assert.ok(!h.clue.includes(h.char), h.id); }
  for (const s of W.similar) assert.ok(!s.clue.includes(s.answer), s.id);
  for (const v of W.vocab) assert.ok(!v.example.includes(v.word), v.id);
});
test('三下第 12 課課文和字詞的語詞一致', () => {
  assert.deepEqual(L.vocab.map(v => v.word), W.vocab.map(v => v.word));
  L.vocab.forEach((v, i) => assert.equal(v.meaning, W.vocab[i].meaning, v.word));
});
test('三下第 12 課圖片都在 images/B12，或列在待生成清單', () => {
  const p = W.phrase;
  const imgs = [...W.hanzi.map(h => h.img), ...W.vocab.map(v => v.img), ...W.charwords.map(c => c.img), ...W.idioms.map(x => x.situationImg),
    ...W.listen.flatMap(l => l.options.map(o => o.img)), p.intro.img, ...p.pick.map(x => x.img), ...p.say.map(x => x.img), ...p.words.map(x => x.img),
    p.phrase2.intro.img, ...p.phrase2.fill.map(x => x.img), ...W.pattern.flatMap(pt => [pt.img, ...pt.match.map(x => x.img), ...pt.conj.map(x => x.img)]),
    L.storyMap.head.img, ...L.storyMap.bones.flatMap(b => b.cards.map(c => c.img)), ...L.storyMap.decoys.map(c => c.img), ...L.vocab.map(v => v.img)];
  for (const f of imgs.filter(Boolean)) assert.ok(imgOk(f), f);
});
test('三下第 12 課句型：……邊……，邊……、……永遠……，例句和拖拉句子都用到關聯詞', () => {
  assert.deepEqual(W.pattern.map(pt => pt.key), ['bianbian', 'yongyuan']);
  const S = require('../../assets/core/speechcheck.js');
  for (const pt of W.pattern) for (const t of pt.examples.concat(pt.conj.map(c => c.full))) assert.equal(S.check({ kind: 'pattern', key: pt.key }, t).status, 'pending', t);
});
test('三下第 12 課修辭：擬人、譬喻，每關 2 題是不是、6 題選選看', () => {
  assert.deepEqual(W.rhetoric.cards.map(c => c.key), ['personify', 'simile']);
  for (const c of W.rhetoric.cards) {
    assert.deepEqual(c.yesno.map(y => y.answer), [true, false], c.key);
    assert.deepEqual(c.pick.map(p => p.options.length), [2, 2, 3, 3, 4, 4], c.key);
  }
  for (const c of W.rhetoric.cards) assert.equal(W.rhetoric.quiz.filter(q => q.answer === c.name).length, 2, c.name);
});
test('三下第 12 課課文格式正確、依據句找得到', () => {
  assert.deepEqual(validateLesson(L), []);
  assert.equal(L.paragraphs.length, 8);
  L.quiz.concat(L.testExtra, [L.storyMap.tail]).filter(q => !q.hints).forEach(q => assert.ok(locate(L, q.evidence).sentIds.length, q.id));
  L.storyMap.bones.forEach(b => assert.ok(locate(L, b.evidence).sentIds.length, b.id));
});
test('三下第 12 課字詞練習裡沒有照抄課文句子', () => {
  const all = JSON.stringify(W);
  L.paragraphs.flatMap(p => p.sentences).forEach(s => s.text.split(/[，。！？：；「」]/).filter(x => x.length >= 8).forEach(t => assert.ok(!all.includes(t), t)));
});
