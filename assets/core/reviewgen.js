/* 錯題複習：把要複習的題號變成題目（魚骨圖的骨頭轉成選擇題） */
(function (root, factory) {
  var m = factory(root.H3A && root.H3A.quizgen || (typeof require === 'function' ? require('./quizgen.js') : null),
    root.H3A && root.H3A.fishbone || (typeof require === 'function' ? require('./fishbone.js') : null));
  if (typeof module === 'object' && module.exports) module.exports = m;
  else { root.H3A = root.H3A || {}; root.H3A.reviewgen = m; }
})(this, function (quizgen, fishbone) {
  /* 大意小偵探：options 第一個是答案（字串），錯的是 [文字, 為什麼不對]；提示會打開那幾段課文。題目有空格就用拖的 */
  function gistQuestion(it, r) {
    var all = it.options.map(function (o) { return typeof o === 'string' ? { text: o } : { text: o[0], note: o[1] }; });
    var order = quizgen.shuffle(all, r), where = '第 ' + it.paras.join('、') + ' 段';
    var para = function (open) { return { paras: it.paras, sentIds: [], highlight: open }; };
    var drag = /＿/.test(it.prompt);
    /* 拖的是長句子：用一條一條的版面（原本的大方塊是給單字、語詞用的，長句子會超出畫面） */
    return { id: it.id, prompt: it.prompt, say: it.prompt.replace(/＿+/g, '什麼'), options: order, answer: order.indexOf(all[0]), list: true, drag: drag,
      optionsClass: drag ? 'long' : '', promptClass: drag ? 'long-slot' : '',
      hints: { h1: { text: '再想想看。答案在課文' + where + '。', para: para(false) },
        h2: { text: '讀一讀' + where + '，想一想哪一個才對。', para: para(true) },
        teach: { text: '答案是「' + all[0].text + '」。' + it.why } } };
  }
  function gistItems(lesson) { var g = lesson.gist; return g ? [].concat(g.point, g.build, g.heart) : []; }
  function buildReviewQuestions(lesson, ids, r) {
    var out = [];
    ids.forEach(function (id) {
      var map = lesson.storyMap;
      var pool = lesson.quiz.concat(lesson.testExtra).concat(map && map.tail ? [map.tail] : []);
      var q = pool.filter(function (x) { return x.id === id; })[0];
      if (q) { out.push(quizgen.prepare(q, r)); return; }
      if (map && fishbone.bone(map, id)) { out.push(fishbone.boneQuestion(map, id, r)); return; }
      var g = gistItems(lesson).filter(function (x) { return x.id === id; })[0];
      if (g) out.push(gistQuestion(g, r));
    });
    return out;
  }
  return { buildReviewQuestions: buildReviewQuestions, gistQuestion: gistQuestion, gistItems: gistItems };
});
