/* 大意小偵探（老師要求：學生不會統整大意、看不懂課文背後的意思）：抓重點 → 組大意 → 猜心裡話。
   全部用點的、拖的（課文理解不要口頭回答）；題目在課文檔的 gist（字詞資料檔寫 gist: true，課次頁才出現卡片） */
(function (root) {
  var H3A = root.H3A;
  var STEPS = [
    { key: 'point', name: '抓重點', say: '每幾段只挑一件最重要的事，小細節不要選。' },
    { key: 'build', name: '組大意', say: '大意有三塊：誰、遇到什麼事、結果怎樣。一塊一塊拼起來。' },
    { key: 'heart', name: '猜心裡話', say: '有些意思課文沒有直接寫出來，想一想他心裡在想什麼。' }
  ];
  H3A.pages.gist = function run(main, ctx) {
    var g = ctx.lesson && ctx.lesson.gist;
    if (!g) { H3A.ui.flow.missing(main); return; }
    var steps = STEPS.map(function (s) {
      return { key: s.key, name: s.name, say: s.say, make: function (r) { return g[s.key].map(function (it) { return H3A.reviewgen.gistQuestion(it, r); }); } };
    });
    H3A.ui.runSteps(main, ctx, 'gist', steps, function () { run(main, ctx); });
  };
})(this);
