/* 課次編號（老師要求：同一個網站放各年級的課，首頁切換）：
   一個英文字母（哪一冊）＋兩位數字（第幾課）。
     E = 二下、L = 三上、B = 三下、S = 四下、W = 五下、X = 六下
   L01～L12 是三上，B01、B02…… 是三下，S01…… 是四下，依此類推。
   年級、學期、檔名、課號、顯示的文字都從課次編號算出來。
   新增一冊：在 BOOKS 加一行，backend/Code.gs 裡檢查課次的 /^[ELBSWX]\d{2}$/ 也要加同一個字母 */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else { root.H3A = root.H3A || {}; root.H3A.terms = m; }
})(this, function () {
  /* 顯示順序：年級由小到大。pub：教材版本（老師雲端的四下、五下、六下資料是康軒版，三年級是翰林版） */
  var BOOKS = [
    { k: 'E', grade: '二', half: '下', pub: '翰林' },
    { k: 'L', grade: '三', half: '上', pub: '翰林' },
    { k: 'B', grade: '三', half: '下', pub: '翰林' },
    { k: 'S', grade: '四', half: '下', pub: '康軒' },
    { k: 'W', grade: '五', half: '下', pub: '康軒' },
    { k: 'X', grade: '六', half: '下', pub: '康軒' }
  ];
  var BY = {}; BOOKS.forEach(function (b) { BY[b.k] = b; });
  var LETTERS = BOOKS.map(function (b) { return b.k; }).join('');
  var ID_RE = new RegExp('^[' + LETTERS + ']\\d\\d$');
  /* 舊版用數字代表學期：1 = 三上、2 = 三下 */
  function norm(t) { return t === 1 || t === '1' ? 'L' : t === 2 || t === '2' ? 'B' : BY[t] ? t : null; }
  function isLessonId(id) { return typeof id === 'string' && ID_RE.test(id); }
  function bookOf(id) { var k = String(id || '').charAt(0); return BY[k] ? k : 'L'; }
  /* 資料檔名：三上維持 lesson01，其他冊前面加字母（lessonB01、lessonS01……） */
  function fileBase(id) { var k = bookOf(id); return 'lesson' + (k === 'L' ? '' : k) + String(id).slice(1); }
  function lessonNo(id) { return parseInt(String(id).slice(1), 10); }
  function termName(t) { var b = BY[norm(t) || 'L']; return b.grade + b.half; }
  function gradeName(t) { return BY[norm(t) || 'L'].grade + '年級'; }
  /* 首頁上方的標題：「翰林國語三年級」「康軒國語四年級」 */
  function brand(t) { return BY[norm(t) || 'L'].pub + '國語' + gradeName(t); }
  function gradeTerm(id, short) {
    var b = BY[bookOf(id)], up = b.half === '上';
    return b.grade + '年級' + (short ? (up ? '（上）' : '（下）') : (up ? '上學期' : '下學期'));
  }
  /* 老師後台：三上照舊只寫「第 N 課」，其他冊前面標冊名（三下、四下……） */
  function lessonLabel(id) { var k = bookOf(id); return (k === 'L' ? '' : termName(k) + ' ') + '第 ' + lessonNo(id) + ' 課'; }
  function ofTerm(lessons, t) { var k = norm(t); return (lessons || []).filter(function (l) { return bookOf(l.id) === k; }); }
  function openCount(lessons, t) { return ofTerm(lessons, t).filter(function (l) { return l.open; }).length; }
  /* 首頁的分頁：三上、三下一定有（三下沒課時顯示「準備中」），其他冊有課（開放或還沒開放）才出現 */
  function booksIn(lessons) {
    return BOOKS.filter(function (b) { return b.k === 'L' || b.k === 'B' || ofTerm(lessons, b.k).length; }).map(function (b) { return b.k; });
  }
  /* 存起來的選擇：選哪一冊（t），和那時三下開放了幾課（b） */
  function saveTerm(lessons, t) { return { t: norm(t) || 'L', b: openCount(lessons, 'B') }; }
  /* 預設看哪一冊：選過就用選過的，但是
     - 選的那一冊沒有開放的課（例如三下還沒做就點了三下）→ 不算數；
     - 三下還沒開放時選了三上，後來三下開放了 → 換到三下（老師要求：三下開了就先看三下）。
     沒選過：三下有開放的課就三下，不然三上；都沒有就第一個有開放課的冊。
     舊版存的是數字，當作「選的時候三下的課跟現在一樣多」 */
  function defaultTerm(lessons, saved) {
    var b = openCount(lessons, 'B');
    var s = norm(saved) ? { t: norm(saved), b: b } : saved && typeof saved === 'object' ? { t: norm(saved.t), b: saved.b } : null;
    if (s && s.t && openCount(lessons, s.t) && !(s.t === 'L' && s.b === 0 && b > 0)) return s.t;
    if (b) return 'B';
    if (openCount(lessons, 'L')) return 'L';
    var any = BOOKS.filter(function (x) { return openCount(lessons, x.k); })[0];
    return any ? any.k : 'L';
  }
  return { BOOKS: BOOKS, norm: norm, isLessonId: isLessonId, bookOf: bookOf, fileBase: fileBase, lessonNo: lessonNo,
    termName: termName, gradeName: gradeName, brand: brand, gradeTerm: gradeTerm, lessonLabel: lessonLabel, ofTerm: ofTerm,
    booksIn: booksIn, defaultTerm: defaultTerm, saveTerm: saveTerm };
});
