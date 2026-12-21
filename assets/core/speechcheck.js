/* 說說看：檢查學生說的話。系統只判斷句型；合不合理交給老師（pending） */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else { root.H3A = root.H3A || {}; root.H3A.speechcheck = m; }
})(this, function () {
  var PATTERNS = { zhiyao: ['只要', '就'], ruguo: ['如果', '不但', '還'], yinwei: ['因為', '只能'], jingran: ['竟然'], cai: ['才'], yibian: ['一邊', '一邊'], xianzai: ['先', '再'], chule: ['除了', '還'], youren: ['有人', '有人'], caineng: ['才能'], meixiangdao: ['沒想到'], jiu: ['就'], yihuier: ['一會兒', '一會兒'], weile: ['為了'], erqie: ['而且'], rang: ['讓'], yinsuo: ['因為', '所以'], dang: ['當'], keshi: ['可是'], buzhi: ['不只', '還'], jishi: ['即使', '也'], yiding: ['只要', '一定'], que: ['卻'], meiyou: ['沒有', '卻能'], zhihao: ['為了', '只好'], xianjie: ['先', '接著', '最後'], liandou: ['連', '都'], zhidao: ['過去', '直到', '才'], yeshi: ['這是', '也是'], buguan: ['不管', '總是'], yinci: ['因此'], budan: ['不但', '還'], jiran: ['既然', '就'], yidan: ['一旦', '就'], bianbian: ['邊', '邊'], yongyuan: ['永遠'], yushi: ['於是'], jiyou: ['既', '又'], faner: ['反而'], bulun: ['不論', '總'], zuipa: ['最喜歡', '最怕'], wulun: ['無論', '都'], bian: ['便'], budanye: ['不但', '也'], youde: ['有的', '有的'], huibuhui: ['會不會', '就'], bujinye: ['不僅', '也'], suiran: ['雖然', '但是'], jiye: ['既', '也'], jiusuan: ['就算', '也'], meidang: ['每當', '就'], bujinhai: ['不僅', '還'], ruguojiu: ['如果', '就'], miande: ['免得'], zhisuoyi: ['之所以', '是因為'], zhiyaodou: ['只要', '都'], zhiyoucai: ['只有', '才'], fouze: ['否則'], buzhilian: ['不只', '連', '也'], danshi: ['但是'], buzhidao: ['不知道是', '還是'], youyu: ['由於'], shier: ['時而', '時而'], xiangjiao: ['相較於', '比較'], shouxian: ['首先', '其次', '最後'], suizhe: ['隨著'], yimian: ['一面', '一面'], youyou: ['又'], bei: ['被'], xiangyiyang: ['像', '一樣'], daodi: ['到底', '還是'], yuelaiyue: ['越來越'], bigeng: ['比', '更'], jingguo: ['經過', '終於'], youer: ['又', '又'], zhihaozuo: ['只好'], yijiu: ['一', '就'] };
  var MIN_PART = 2;

  function normalize(s) {
    return String(s || '').replace(/[\s，,。.！!？?、；;：:「」『』“”"'（）()…～~—-]/g, '');
  }
  function bad(reason) { return { status: 'bad', reason: reason }; }

  /* 關鍵詞要依序出現，每兩個關鍵詞之間、最後一個之後都要有內容 */
  function pattern(words, t) {
    var pos = 0, ends = [];
    for (var i = 0; i < words.length; i++) {
      var at = t.indexOf(words[i], pos);
      if (at < 0) return bad(t.indexOf(words[i]) < 0 ? 'missing:' + words[i] : 'order');
      if (i > 0 && at - ends[i - 1] < MIN_PART) return bad('short');
      ends.push(at + words[i].length);
      pos = at + words[i].length;
    }
    if (t.length - pos < MIN_PART) return bad('short');
    return { status: 'pending', reason: null };
  }

  function check(rule, said) {
    var t = normalize(said);
    if (rule.kind === 'phrase') {
      if (rule.accept.map(normalize).indexOf(t) >= 0) return { status: 'correct', reason: null };
      return /^.{2,}的.+$/.test(t) ? { status: 'pending', reason: null } : bad('phrase');
    }
    if (rule.kind === 'word') {
      if (t.indexOf(rule.word) < 0) return bad('word');
      /* 有給前半句（用語詞造句的鷹架）時，前半句加上說的話一起算長度 */
      return (normalize(rule.front || '') + t).length >= (rule.min || 6) ? { status: 'pending', reason: null } : bad('short');
    }
    if (rule.kind === 'pattern') return pattern(PATTERNS[rule.key], normalize(rule.front) + t);
    /* 自由回答（說說你的想法）：電腦判斷不了對錯，夠長就交給老師批改 */
    if (rule.kind === 'free') return t.length >= (rule.min || 6) ? { status: 'pending', reason: null } : bad('short');
    return bad('rule');
  }

  return { normalize: normalize, check: check, PATTERNS: PATTERNS };
});
