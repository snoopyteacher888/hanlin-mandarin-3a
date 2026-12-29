const test = require('node:test');
const assert = require('node:assert/strict');
const T = require('../../assets/core/terms.js');

test('isLessonId', () => {
  assert.ok(T.isLessonId('L01')); assert.ok(T.isLessonId('B12'));
  assert.ok(T.isLessonId('S01')); assert.ok(T.isLessonId('W01')); assert.ok(T.isLessonId('X01')); assert.ok(T.isLessonId('E01'));
  assert.ok(!T.isLessonId('Q01')); assert.ok(!T.isLessonId('B1')); assert.ok(!T.isLessonId('')); assert.ok(!T.isLessonId(undefined));
});
test('bookOf / fileBase / lessonNo', () => {
  assert.equal(T.bookOf('L06'), 'L'); assert.equal(T.bookOf('B06'), 'B'); assert.equal(T.bookOf('S03'), 'S');
  assert.equal(T.fileBase('S03'), 'lessonS03'); assert.equal(T.fileBase('X12'), 'lessonX12');
  assert.equal(T.fileBase('L06'), 'lesson06'); assert.equal(T.fileBase('B06'), 'lessonB06');
  assert.equal(T.lessonNo('B10'), 10);
});
test('names', () => {
  assert.equal(T.termName(1), '三上'); assert.equal(T.termName(2), '三下');
  assert.equal(T.gradeTerm('L01'), '三年級上學期'); assert.equal(T.gradeTerm('B01'), '三年級下學期');
  assert.equal(T.gradeTerm('B01', true), '三年級（下）'); assert.equal(T.gradeTerm('L01', true), '三年級（上）');
  assert.equal(T.lessonLabel('L02'), '第 2 課'); assert.equal(T.lessonLabel('B02'), '三下 第 2 課');
  assert.equal(T.termName('S'), '四下'); assert.equal(T.termName('W'), '五下'); assert.equal(T.termName('X'), '六下'); assert.equal(T.termName('E'), '二下');
  assert.equal(T.gradeTerm('S01'), '四年級下學期'); assert.equal(T.gradeTerm('E01', true), '二年級（下）');
  assert.equal(T.lessonLabel('S05'), '四下 第 5 課'); assert.equal(T.gradeName('X'), '六年級'); assert.equal(T.gradeName(2), '三年級');
  assert.equal(T.brand('B'), '翰林國語三年級'); assert.equal(T.brand('S'), '康軒國語四年級');
});
test('ofTerm keeps order', () => {
  const ls = [{ id: 'L01' }, { id: 'B01' }, { id: 'L02' }, { id: 'B02' }];
  assert.deepEqual(T.ofTerm(ls, 1).map(l => l.id), ['L01', 'L02']);
  assert.deepEqual(T.ofTerm(ls, 2).map(l => l.id), ['B01', 'B02']);
  assert.deepEqual(T.ofTerm(ls.concat([{ id: 'S01' }]), 'S').map(l => l.id), ['S01']);
});
test('booksIn: 三上三下一定有，其他冊有課才出現，照年級排', () => {
  assert.deepEqual(T.booksIn([{ id: 'L01' }]), ['L', 'B']);
  assert.deepEqual(T.booksIn([{ id: 'S01' }, { id: 'L01' }, { id: 'E01' }]), ['E', 'L', 'B', 'S']);
});
test('defaultTerm', () => {
  const onlyA = [{ id: 'L01', open: true }];
  const bClosed = onlyA.concat([{ id: 'B01', open: false }]);
  const bOpen = onlyA.concat([{ id: 'B01', open: true }]);
  assert.equal(T.defaultTerm(onlyA, 0), 'L');
  assert.equal(T.defaultTerm(bClosed, undefined), 'L');
  assert.equal(T.defaultTerm(bOpen, null), 'B');
  assert.equal(T.defaultTerm(bOpen, 1), 'L', '選過三上就停在三上');
  assert.equal(T.defaultTerm(bOpen, 2), 'B', '選過三下就停在三下');
  assert.equal(T.defaultTerm(bOpen, 'x'), 'B', '壞掉的值當作沒選過');
});

/* 選過的學期沒有開放的課（例如還沒做三下就點了三下），就照預設規則；
   在三下還沒開放時選了三上，三下開放後要自動換到三下（這台裝置第一次看到三下開放） */
test('defaultTerm ignores a saved term with no open lessons', () => {
  const onlyA = [{ id: 'L01', open: true }];
  const bOpen = onlyA.concat([{ id: 'B01', open: true }]);
  const bClosed = onlyA.concat([{ id: 'B01', open: false }]);
  assert.equal(T.defaultTerm(onlyA, { t: 2, b: 0 }), 'L');
  assert.equal(T.defaultTerm(bClosed, 2), 'L');
  assert.equal(T.defaultTerm(bOpen, { t: 1, b: 0 }), 'B', '選三上時三下還沒開放 → 三下開放後換到三下');
  assert.equal(T.defaultTerm(bOpen, { t: 1, b: 1 }), 'L', '三下開放後自己選三上 → 停在三上');
  assert.equal(T.defaultTerm(bOpen, { t: 2, b: 1 }), 'B');
});
test('saveTerm records how many 三下 lessons were open', () => {
  const bOpen = [{ id: 'L01', open: true }, { id: 'B01', open: true }, { id: 'B02', open: false }];
  assert.deepEqual(T.saveTerm(bOpen, 1), { t: 'L', b: 1 });
  assert.deepEqual(T.saveTerm([{ id: 'L01', open: true }], 2), { t: 'B', b: 0 });
});

test('defaultTerm with other grades', () => {
  const ls = [{ id: 'L01', open: true }, { id: 'B01', open: true }, { id: 'S01', open: true }, { id: 'W01', open: false }];
  assert.equal(T.defaultTerm(ls, { t: 'S', b: 1 }), 'S', '選過四下就停在四下');
  assert.equal(T.defaultTerm(ls, { t: 'W', b: 1 }), 'B', '五下還沒開放 → 預設');
  assert.equal(T.defaultTerm(ls, 'S'), 'S');
  assert.equal(T.defaultTerm([{ id: 'S01', open: true }], null), 'S', '只有四下開放');
});
