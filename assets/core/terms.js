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
  function openCount(lessons, t) { return ofTerm(lessons, t).filter(function (l) { return l.open; }).length; }
  /* 存起來的選擇：選哪個學期（t），和那時三下開放了幾課（b） */
  function saveTerm(lessons, t) { return { t: t, b: openCount(lessons, 2) }; }
  /* 預設學期：選過就用選過的，但是
     - 選的學期沒有開放的課（例如三下還沒做就點了三下）→ 不算數；
     - 三下還沒開放時選了三上，後來三下開放了 → 換到三下（老師要求：三下開了就先看三下）。
     沒選過：三下有開放的課就三下，不然三上。舊版存的是數字，當作「選的時候三下的課跟現在一樣多」 */
  function defaultTerm(lessons, saved) {
    var b = openCount(lessons, 2);
    var s = saved === 1 || saved === 2 ? { t: saved, b: b } : saved;
    if (s && (s.t === 1 || s.t === 2) && openCount(lessons, s.t) && !(s.t === 1 && s.b === 0 && b > 0)) return s.t;
    return b ? 2 : 1;
  }
  return { isLessonId: isLessonId, termOf: termOf, fileBase: fileBase, lessonNo: lessonNo, termName: termName,
    gradeTerm: gradeTerm, lessonLabel: lessonLabel, ofTerm: ofTerm, defaultTerm: defaultTerm, saveTerm: saveTerm };
});
