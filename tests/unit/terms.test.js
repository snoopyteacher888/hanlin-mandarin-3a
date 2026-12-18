const test = require('node:test');
const assert = require('node:assert/strict');
const T = require('../../assets/core/terms.js');

test('isLessonId', () => {
  assert.ok(T.isLessonId('L01')); assert.ok(T.isLessonId('B12'));
  assert.ok(!T.isLessonId('X01')); assert.ok(!T.isLessonId('B1')); assert.ok(!T.isLessonId('')); assert.ok(!T.isLessonId(undefined));
});
test('termOf / fileBase / lessonNo', () => {
  assert.equal(T.termOf('L06'), 1); assert.equal(T.termOf('B06'), 2);
  assert.equal(T.fileBase('L06'), 'lesson06'); assert.equal(T.fileBase('B06'), 'lessonB06');
  assert.equal(T.lessonNo('B10'), 10);
});
test('names', () => {
  assert.equal(T.termName(1), '三上'); assert.equal(T.termName(2), '三下');
  assert.equal(T.gradeTerm('L01'), '三年級上學期'); assert.equal(T.gradeTerm('B01'), '三年級下學期');
  assert.equal(T.gradeTerm('B01', true), '三年級（下）'); assert.equal(T.gradeTerm('L01', true), '三年級（上）');
  assert.equal(T.lessonLabel('L02'), '第 2 課'); assert.equal(T.lessonLabel('B02'), '三下 第 2 課');
});
test('ofTerm keeps order', () => {
  const ls = [{ id: 'L01' }, { id: 'B01' }, { id: 'L02' }, { id: 'B02' }];
  assert.deepEqual(T.ofTerm(ls, 1).map(l => l.id), ['L01', 'L02']);
  assert.deepEqual(T.ofTerm(ls, 2).map(l => l.id), ['B01', 'B02']);
});
test('defaultTerm', () => {
  const onlyA = [{ id: 'L01', open: true }];
  const bClosed = onlyA.concat([{ id: 'B01', open: false }]);
  const bOpen = onlyA.concat([{ id: 'B01', open: true }]);
  assert.equal(T.defaultTerm(onlyA, 0), 1);
  assert.equal(T.defaultTerm(bClosed, undefined), 1);
  assert.equal(T.defaultTerm(bOpen, null), 2);
  assert.equal(T.defaultTerm(bOpen, 1), 1, '選過三上就停在三上');
  assert.equal(T.defaultTerm(onlyA, 2), 2, '選過三下就停在三下');
  assert.equal(T.defaultTerm(bOpen, 'x'), 2, '壞掉的值當作沒選過');
});
