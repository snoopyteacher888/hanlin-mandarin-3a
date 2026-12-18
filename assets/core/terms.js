/* 課次編號（老師要求：同一個網站放三上、三下，首頁切換）：
   L01～L12 是三上，B01、B02…… 是三下（B = 下學期）。學期、檔名、課號、顯示的文字都從課次編號算出來 */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else { root.H3A = root.H3A || {}; root.H3A.terms = m; }
})(this, function () {
  var GRADE = '三';
  function isLessonId(id) { return typeof id === 'string' && /^[LB]\d\d$/.test(id); }
  function termOf(id) { return String(id || '').charAt(0) === 'B' ? 2 : 1; }
  /* 資料檔名：三上維持 lesson01，三下是 lessonB01 */
  function fileBase(id) { return 'lesson' + (termOf(id) === 2 ? 'B' : '') + String(id).slice(1); }
  function lessonNo(id) { return parseInt(String(id).slice(1), 10); }
  function termName(t) { return GRADE + (t === 2 ? '下' : '上'); }
  function gradeTerm(id, short) {
    var up = termOf(id) === 1;
    return GRADE + '年級' + (short ? (up ? '（上）' : '（下）') : (up ? '上學期' : '下學期'));
  }
  /* 老師後台：三下的題目前面標「三下」，三上照舊 */
  function lessonLabel(id) { return (termOf(id) === 2 ? termName(2) + ' ' : '') + '第 ' + lessonNo(id) + ' 課'; }
  function ofTerm(lessons, t) { return (lessons || []).filter(function (l) { return termOf(l.id) === t; }); }
  /* 預設學期：選過就用選過的；沒選過，三下有開放的課就三下，不然三上 */
  function defaultTerm(lessons, saved) {
    if (saved === 1 || saved === 2) return saved;
    return ofTerm(lessons, 2).some(function (l) { return l.open; }) ? 2 : 1;
  }
  return { isLessonId: isLessonId, termOf: termOf, fileBase: fileBase, lessonNo: lessonNo, termName: termName,
    gradeTerm: gradeTerm, lessonLabel: lessonLabel, ofTerm: ofTerm, defaultTerm: defaultTerm };
});
