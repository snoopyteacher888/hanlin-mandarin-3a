/* 句型：先選句型，再分五步：認識句型 → 前後配對 → 拼句子 → 說後半句 → 自己說一句 */
(function (root) {
  var H3A = root.H3A; var h = H3A.ui.h; var F = H3A.ui.flow, Q = H3A.wordq;

  function halfQ(pt, x) { return Q.speakQuestion(x, { kind: 'pattern', key: pt.key, front: x.front }, '說說看：把句子說完'); }
  /* 自己說一句的鷹架（老師要求）：按第一下 💡 給一張圖、說可以怎麼造句；第二下 💡 或說錯，就給前半句，讓孩子自己說後半句。
     圖和前半句用「前後配對」最後一題的（同一個句型） */
  function wholeQ(pt, x) {
    var q = Q.speakQuestion(x, { kind: 'pattern', key: pt.key }, '用「' + pt.title + '」說一句話');
    var m = pt.match && pt.match[pt.match.length - 1];
    if (m && m.img && m.front) {
      q.scaffold = { front: m.front };
      q.hints.h1 = { text: x.clue.split('想想看')[0] + '看看這張圖，可以怎麼說？', img: m.img };
      q.hints.h2 = { text: '老師幫你說好前半句了，換你把後半句說完。' };
    }
    return q;
  }

  /* 句型公式：🟧關聯詞、🟦條件（假設）、🟩結果 */
  var FORMULA = {
    zhiyao: [['只要', 'conj'], ['要做到的事', 'cond'], ['就', 'conj'], ['會有的結果', 'res1']],
    ruguo: [['如果', 'conj'], ['假設做了什麼事', 'cond'], ['不但', 'conj'], ['第一個結果', 'res1'], ['還', 'conj'], ['第二個結果', 'res2']],
    yinwei: [['因為', 'conj'], ['什麼原因', 'cond'], ['誰', 'res1'], ['只能', 'conj'], ['只好怎麼做', 'res1']],
    jingran: [['發生了什麼事', 'cond'], ['竟然', 'conj'], ['想不到的結果', 'res1']],
    cai: [['先做到什麼事', 'cond'], ['才', 'conj'], ['接著發生的事', 'res1']],
    yibian: [['什麼東西', 'cond'], ['一邊', 'conj'], ['這一邊有什麼', 'cond'], ['一邊', 'conj'], ['另一邊有什麼', 'res1']],
    xianzai: [['什麼時候', 'cond'], ['誰', 'res1'], ['先', 'conj'], ['第一件事', 'res1'], ['再', 'conj'], ['第二件事', 'res2']],
    chule: [['做什麼事', 'cond'], ['除了', 'conj'], ['第一個好處', 'res1'], ['還', 'conj'], ['第二個好處', 'res2']],
    youren: [['什麼地方', 'cond'], ['有人', 'conj'], ['做什麼', 'cond'], ['有人', 'conj'], ['做什麼', 'res1'], ['大家怎麼了', 'res2']],
    caineng: [['要先做到的事', 'cond'], ['才能', 'conj'], ['會有的結果', 'res1']],
    meixiangdao: [['本來以為的事', 'cond'], ['沒想到', 'conj'], ['想不到的結果', 'res1']],
    jiu: [['先發生的事', 'cond'], ['就', 'conj'], ['馬上跟著的結果', 'res1']],
    yihuier: [['誰或什麼東西', 'cond'], ['一會兒', 'conj'], ['第一種樣子', 'res1'], ['一會兒', 'conj'], ['第二種樣子', 'res2']],
    weile: [['為了', 'conj'], ['想做到的事', 'cond'], ['誰做了什麼', 'res1']],
    erqie: [['誰或什麼東西', 'cond'], ['第一個好地方', 'res1'], ['而且', 'conj'], ['更進一步的好地方', 'res2']],
    rang: [['先發生的事', 'cond'], ['讓', 'conj'], ['接著出現的情形', 'res1']],
    yinsuo: [['因為', 'conj'], ['什麼原因', 'cond'], ['所以', 'conj'], ['有什麼結果', 'res1']],
    dang: [['當', 'conj'], ['先發生的事', 'cond'], ['接著發生的事', 'res1']],
    keshi: [['做了什麼事', 'cond'], ['可是', 'conj'], ['跟想的不一樣的結果', 'res1']],
    buzhi: [['做什麼事', 'cond'], ['不只', 'conj'], ['要做的一件事', 'res1'], ['還', 'conj'], ['更進一步的事', 'res2']],
    jishi: [['即使', 'conj'], ['就算發生的事', 'cond'], ['也', 'conj'], ['還是會怎麼做', 'res1']],
    yiding: [['只要', 'conj'], ['要做到的事', 'cond'], ['一定', 'conj'], ['會有的結果', 'res1']],
    que: [['做了什麼事', 'cond'], ['卻', 'conj'], ['想不到的結果', 'res1']],
    meiyou: [['沒有', 'conj'], ['少了什麼', 'cond'], ['卻能', 'conj'], ['還是做得到的事', 'res1']],
    zhihao: [['為了', 'conj'], ['想做到的事', 'cond'], ['只好', 'conj'], ['不得不做的事', 'res1']],
    xianjie: [['誰', 'cond'], ['先', 'conj'], ['第一件事', 'res1'], ['接著', 'conj'], ['第二件事', 'res2'], ['最後', 'conj'], ['第三件事', 'res2']],
    liandou: [['什麼情形', 'cond'], ['連', 'conj'], ['什麼', 'res1'], ['都', 'conj'], ['怎麼樣', 'res2']],
    zhidao: [['過去', 'conj'], ['原本的想法', 'cond'], ['直到', 'conj'], ['發生的事', 'res1'], ['才', 'conj'], ['後來知道的事', 'res2']],
    yeshi: [['做什麼事', 'cond'], ['這是', 'conj'], ['第一種好處', 'res1'], ['也是', 'conj'], ['第二種好處', 'res2']],
    buguan: [['不管', 'conj'], ['什麼情況', 'cond'], ['誰', 'res1'], ['總是', 'conj'], ['怎麼做', 'res2']],
    yinci: [['發生的事', 'cond'], ['因此', 'conj'], ['結果', 'res1']],
    budan: [['誰或什麼', 'cond'], ['不但', 'conj'], ['第一個好處', 'res1'], ['還', 'conj'], ['更進一步的好處', 'res2']],
    yushi: [['先發生的事', 'cond'], ['於是', 'conj'], ['接著做的事', 'res1']],
    jiyou: [['誰或什麼', 'cond'], ['既', 'conj'], ['第一種樣子', 'res1'], ['又', 'conj'], ['第二種樣子', 'res2']],
    faner: [['本來以為會怎樣', 'cond'], ['反而', 'conj'], ['相反的結果', 'res1']],
    bulun: [['不論', 'conj'], ['什麼情況', 'cond'], ['誰', 'res1'], ['總', 'conj'], ['一定會怎樣', 'res2']],
    bujinye: [['誰或什麼', 'cond'], ['不僅', 'conj'], ['第一件事', 'res1'], ['也', 'conj'], ['第二件事', 'res2']],
    jiye: [['誰或什麼', 'cond'], ['既', 'conj'], ['第一件事', 'res1'], ['也', 'conj'], ['第二件事', 'res2']],
    jiusuan: [['就算', 'conj'], ['發生的情況', 'cond'], ['也', 'conj'], ['不會改變的結果', 'res1']],
    meidang: [['每當', 'conj'], ['什麼時候', 'cond'], ['就', 'conj'], ['會發生的事', 'res1']],
    bujinhai: [['誰或什麼', 'cond'], ['不僅', 'conj'], ['第一件事', 'res1'], ['還', 'conj'], ['更進一步的事', 'res2']],
    ruguojiu: [['如果', 'conj'], ['假設的情況', 'cond'], ['就', 'conj'], ['會有的結果', 'res1']],
    miande: [['先做的事', 'cond'], ['免得', 'conj'], ['不希望發生的事', 'res1']],
    zhisuoyi: [['誰或什麼', 'cond'], ['之所以', 'conj'], ['有這個結果', 'res1'], ['是因為', 'conj'], ['原因', 'res2']],
    zhiyaodou: [['只要', 'conj'], ['做到的條件', 'cond'], ['都', 'conj'], ['大家會有的結果', 'res1']],
    zhiyoucai: [['只有', 'conj'], ['唯一的條件', 'cond'], ['才', 'conj'], ['能有的結果', 'res1']],
    fouze: [['要做到的事', 'cond'], ['否則', 'conj'], ['不好的結果', 'res1']],
    buzhilian: [['不只', 'conj'], ['一般的情形', 'cond'], ['連', 'conj'], ['更特別的情形', 'res1'], ['也', 'conj'], ['怎麼樣', 'res2']],
    danshi: [['先說的情形', 'cond'], ['但是', 'conj'], ['相反的情形', 'res1']],
    buzhidao: [['不知道是', 'conj'], ['一種可能', 'cond'], ['還是', 'conj'], ['另一種可能', 'res1']],
    youyu: [['由於', 'conj'], ['原因', 'cond'], ['造成的結果', 'res1']],
    shier: [['誰或什麼', 'cond'], ['時而', 'conj'], ['第一種樣子', 'res1'], ['時而', 'conj'], ['第二種樣子', 'res2']],
    xiangjiao: [['相較於', 'conj'], ['一件事', 'cond'], ['比較', 'conj'], ['更喜歡或更適合的事', 'res1']],
    shouxian: [['首先', 'conj'], ['第一點', 'cond'], ['其次', 'conj'], ['第二點', 'res1'], ['最後', 'conj'], ['第三點', 'res2']],
    suizhe: [['隨著', 'conj'], ['什麼在改變', 'cond'], ['跟著改變的事', 'res1']],
    yimian: [['誰', 'cond'], ['一面', 'conj'], ['第一個動作', 'res1'], ['一面', 'conj'], ['同時做的動作', 'res2']],
    youyou: [['什麼東西', 'cond'], ['第一個樣子', 'res1'], ['又', 'conj'], ['第二個樣子', 'res2']],
    bei: [['誰或什麼東西', 'cond'], ['被', 'conj'], ['誰', 'res1'], ['怎麼了', 'res2']],
    xiangyiyang: [['誰', 'cond'], ['像', 'conj'], ['什麼', 'res1'], ['一樣', 'conj'], ['怎麼樣', 'res2']],
    daodi: [['到底', 'conj'], ['一種可能', 'cond'], ['還是', 'conj'], ['另一種可能', 'res1']],
    yuelaiyue: [['誰或什麼', 'cond'], ['越來越', 'conj'], ['慢慢變成的樣子', 'res1']],
    bigeng: [['誰或什麼', 'cond'], ['比', 'conj'], ['拿來比的對象', 'res1'], ['更', 'conj'], ['更怎麼樣', 'res2']],
    jingguo: [['經過', 'conj'], ['事情的過程', 'cond'], ['終於', 'conj'], ['最後的結果', 'res1']],
    youer: [['誰或什麼', 'cond'], ['又', 'conj'], ['第一種樣子', 'res1'], ['又', 'conj'], ['第二種樣子', 'res2']],
    zhihaozuo: [['遇到的情況', 'cond'], ['只好', 'conj'], ['不得不做的事', 'res1']],
    yijiu: [['誰', 'cond'], ['一', 'conj'], ['先做的動作', 'res1'], ['就', 'conj'], ['馬上接著的動作', 'res2']],
    suiran: [['雖然', 'conj'], ['一個事實', 'cond'], ['但是', 'conj'], ['相反的結果', 'res1']],
    youde: [['有的', 'conj'], ['一部分怎麼樣', 'res1'], ['有的', 'conj'], ['另一部分怎麼樣', 'res2']],
    huibuhui: [['會不會', 'conj'], ['做了什麼', 'cond'], ['就', 'conj'], ['想像的結果', 'res1']],
    budanye: [['誰或什麼', 'cond'], ['不但', 'conj'], ['第一件事', 'res1'], ['也', 'conj'], ['第二件事', 'res2']],
    bian: [['先發生的事', 'cond'], ['便', 'conj'], ['馬上接著做的事', 'res1']],
    wulun: [['無論', 'conj'], ['哪一種情況', 'cond'], ['都', 'conj'], ['一樣的結果', 'res1']],
    zuipa: [['誰', 'cond'], ['最喜歡', 'conj'], ['喜歡的東西', 'res1'], ['最怕', 'conj'], ['怕的東西', 'res2']],
    jiran: [['既然', 'conj'], ['已經知道的事', 'cond'], ['就', 'conj'], ['該怎麼做', 'res1']],
    yidan: [['一旦', 'conj'], ['假設發生的事', 'cond'], ['就', 'conj'], ['會有的結果', 'res1']],
    bianbian: [['誰', 'cond'], ['邊', 'conj'], ['第一個動作', 'res1'], ['邊', 'conj'], ['同時做的動作', 'res2']],
    yongyuan: [['什麼情況', 'cond'], ['永遠', 'conj'], ['一直不變的結果', 'res1']],
  };
  var LABEL = { zhiyao: { cond: '條件', res1: '結果' }, ruguo: { cond: '假設', res1: '結果一', res2: '結果二' }, yinwei: { cond: '原因', res1: '結果' }, jingran: { cond: '發生的事', res1: '想不到的結果' }, cai: { cond: '先做到的事', res1: '接著發生的事' }, yibian: { cond: '這一邊', res1: '另一邊' }, xianzai: { cond: '什麼時候', res1: '第一件事', res2: '第二件事' }, chule: { cond: '做什麼事', res1: '第一個好處', res2: '第二個好處' }, youren: { cond: '有人做這個', res1: '有人做那個', res2: '大家怎麼了' }, caineng: { cond: '要先做到的事', res1: '會有的結果' }, meixiangdao: { cond: '本來以為', res1: '想不到的結果' }, jiu: { cond: '先發生的事', res1: '馬上跟著的結果' }, yihuier: { cond: '誰或什麼東西', res1: '第一種樣子', res2: '第二種樣子' }, weile: { cond: '想做到的事', res1: '做了什麼' }, erqie: { cond: '誰或什麼東西', res1: '第一個好地方', res2: '更進一步的好地方' }, rang: { cond: '先發生的事', res1: '接著出現的情形' }, yinsuo: { cond: '原因', res1: '結果' }, dang: { cond: '先發生的事', res1: '接著發生的事' }, keshi: { cond: '做了什麼事', res1: '不一樣的結果' }, buzhi: { cond: '做什麼事', res1: '要做的一件事', res2: '更進一步的事' }, jishi: { cond: '就算發生的事', res1: '還是會怎麼做' }, yiding: { cond: '條件', res1: '一定會有的結果' }, que: { cond: '做了什麼事', res1: '想不到的結果' }, meiyou: { cond: '少了什麼', res1: '還是做得到的事' }, zhihao: { cond: '想做到的事', res1: '不得不做的事' }, xianjie: { cond: '誰', res1: '第一件事', res2: '接下來的事' }, liandou: { cond: '什麼情形', res1: '連什麼', res2: '都怎麼樣' }, zhidao: { cond: '原本的想法', res1: '發生的事', res2: '後來知道的事' }, yeshi: { cond: '做什麼事', res1: '第一種好處', res2: '第二種好處' }, buguan: { cond: '什麼情況', res1: '誰', res2: '總是怎麼做' }, yinci: { cond: '原因', res1: '結果' }, budan: { cond: '誰或什麼', res1: '第一個好處', res2: '更進一步的好處' }, jiran: { cond: '已經知道的事', res1: '該怎麼做' }, yidan: { cond: '假設發生的事', res1: '會有的結果' }, bianbian: { cond: '誰', res1: '第一個動作', res2: '同時做的動作' }, yongyuan: { cond: '什麼情況', res1: '一直不變的結果' }, yushi: { cond: '先發生的事', res1: '接著做的事' }, jiyou: { cond: '誰或什麼', res1: '第一種樣子', res2: '第二種樣子' }, faner: { cond: '本來以為會怎樣', res1: '相反的結果' }, bulun: { cond: '什麼情況', res1: '誰', res2: '一定會怎樣' }, zuipa: { cond: '誰', res1: '喜歡的東西', res2: '怕的東西' }, wulun: { cond: '哪一種情況', res1: '一樣的結果' }, bian: { cond: '先發生的事', res1: '馬上接著做的事' }, budanye: { cond: '誰或什麼', res1: '第一件事', res2: '第二件事' }, youde: { res1: '一部分怎麼樣', res2: '另一部分怎麼樣' }, huibuhui: { cond: '做了什麼', res1: '想像的結果' }, bujinye: { cond: '誰或什麼', res1: '第一件事', res2: '第二件事' }, suiran: { cond: '一個事實', res1: '相反的結果' }, jiye: { cond: '誰或什麼', res1: '第一件事', res2: '第二件事' }, jiusuan: { cond: '發生的情況', res1: '不會改變的結果' }, meidang: { cond: '什麼時候', res1: '會發生的事' }, bujinhai: { cond: '誰或什麼', res1: '第一件事', res2: '更進一步的事' }, ruguojiu: { cond: '假設的情況', res1: '會有的結果' }, miande: { cond: '先做的事', res1: '不希望發生的事' }, zhisuoyi: { cond: '誰或什麼', res1: '有這個結果', res2: '原因' }, zhiyaodou: { cond: '做到的條件', res1: '大家會有的結果' }, zhiyoucai: { cond: '唯一的條件', res1: '能有的結果' }, fouze: { cond: '要做到的事', res1: '不好的結果' }, buzhilian: { cond: '一般的情形', res1: '連更特別的情形', res2: '也怎麼樣' }, danshi: { cond: '先說的情形', res1: '相反的情形' }, buzhidao: { cond: '一種可能', res1: '另一種可能' }, youyu: { cond: '原因', res1: '造成的結果' }, shier: { cond: '誰或什麼', res1: '第一種樣子', res2: '第二種樣子' }, xiangjiao: { cond: '一件事', res1: '更喜歡或更適合的事' }, shouxian: { cond: '第一點', res1: '第二點', res2: '第三點' }, suizhe: { cond: '什麼在改變', res1: '跟著改變的事' }, yimian: { cond: '誰', res1: '第一個動作', res2: '同時做的動作' }, youyou: { cond: '什麼東西', res1: '第一個樣子', res2: '第二個樣子' }, bei: { cond: '誰或什麼東西', res1: '誰', res2: '怎麼了' }, xiangyiyang: { cond: '誰', res1: '什麼', res2: '怎麼樣' }, daodi: { cond: '一種可能', res1: '另一種可能' }, yuelaiyue: { cond: '誰或什麼', res1: '慢慢變成的樣子' }, bigeng: { cond: '誰或什麼', res1: '拿來比的對象', res2: '更怎麼樣' }, jingguo: { cond: '事情的過程', res1: '最後的結果' }, youer: { cond: '誰或什麼', res1: '第一種樣子', res2: '第二種樣子' }, zhihaozuo: { cond: '遇到的情況', res1: '不得不做的事' }, yijiu: { cond: '誰', res1: '先做的動作', res2: '馬上接著的動作' } };

  function formulaRow(key) {
    return h('div', { class: 'pt-formula' }, FORMULA[key].map(function (f) {
      return h('span', { class: 'pt-chip ' + f[1] }, f[0]);
    }));
  }
  /* 例句：跟「拼句子」做完的樣子一樣——關聯詞是淡橘色字，其他每一塊放在框裡，
     條件（要做到的事）藍框、結果一綠框、結果二藍綠框，標點放在框外（老師要求）。
     一行放不下就變成一個分句一行，靠左排 */
  function clauseBlocks(text, key) {
    var clauses = Q.patternClauses(text, key);
    function conj(t) { return h('span', { class: 'conj-word fill-conj' }, t); }
    function part(kind, t) {
      var m = /^(.*?)([，。！？、]*)$/.exec(t), out = [];
      if (m[1]) out.push(h('span', { class: 'fill-part role-' + kind }, m[1]));
      if (m[2]) out.push(h('span', { class: 'fill-punct' }, m[2]));
      return out;
    }
    var flat = h('div', { class: 'pt-flat fill-sentence' }), grid = h('div', { class: 'pt-grid fill-sentence' });
    function add(el, nodes) { [].concat(nodes).forEach(function (n) { el.appendChild(n); }); }
    /* 放不下一行時：一個分句一行、靠左排（老師要求：關聯詞上下對齊的排法看起來很怪） */
    clauses.forEach(function (c) {
      var row = h('div', { class: 'pt-row' });
      c.parts.forEach(function (p) { var n = p.conj ? conj(p.text) : part(c.kind, p.text); add(flat, n); add(row, p.conj ? conj(p.text) : part(c.kind, p.text)); });
      grid.appendChild(row);
    });
    var box = h('div', { class: 'pt-sentence pt-example' }, flat, grid, H3A.ui.speaker(text, null));
    function fit() {
      if (!box.isConnected) return;
      box.classList.remove('stacked');
      /* 差幾個像素是小數點誤差，不算放不下 */
      if (flat.scrollWidth > flat.clientWidth + 6) box.classList.add('stacked');
    }
    setTimeout(fit, 0);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    root.addEventListener('resize', fit);
    return box;
  }

  function introSlide(ctx, pt) {
    return F.learn('認識句型：' + pt.title, function () {
      return h('div', { class: 'learn-box' },
        formulaRow(pt.key),
        h('div', { class: 'prompt-img' }, H3A.ui.picture(ctx.lessonId, pt.img, pt.title)),
        F.sayLine(pt.meaning),
        h('p', { class: 'learn-label' }, '📝 例句'),
        pt.examples.map(function (e) { return clauseBlocks(e, pt.key); }));
    }, pt.title.replace(/…+/g, '，') + '。' + pt.meaning + '例如：' + pt.examples.join(''), pt.title);
  }

  function choose(main, ctx, list) {
    var say = '你想練習哪一個句型？';
    main.appendChild(h('div', { class: 'prompt' }, H3A.ui.sayable(h('h2', {}, say), say)));
    main.appendChild(h('div', { class: 'activity-grid' }, list.map(function (pt) {
      return h('div', { class: 'activity-card' },
        h('button', { type: 'button', class: 'activity-main', 'data-pattern': pt.key, onclick: function () { ctx.go('#/' + ctx.lessonId + '/pattern?p=' + pt.key); } },
          H3A.ui.activityIcon('pattern', '🧩'), h('span', { class: 'activity-name' }, pt.title)),
        H3A.ui.speaker(pt.title, pt.title.replace(/…+/g, '，')));
    })));
    if (ctx.auto) H3A.tts.speak(say);
  }

  H3A.pages.pattern = function run(main, ctx) {
    var list = ctx.words && ctx.words.pattern; if (!list) return F.missing(main);
    var params = ctx.params || {};
    if (params.retry) {
      for (var i = 0; i < list.length; i++) {
        var pt0 = list[i];
        var x = pt0.half.filter(function (y) { return y.id === params.retry; })[0];
        if (x) return F.retry(main, ctx, halfQ(pt0, x));
        x = pt0.whole.filter(function (y) { return y.id === params.retry; })[0];
        if (x) return F.retry(main, ctx, wholeQ(pt0, x));
      }
    }
    var pt = list.filter(function (y) { return y.key === params.p; })[0];
    if (!pt) return choose(main, ctx, list);
    var S = H3A.quizgen.shuffle;
    H3A.ui.runSteps(main, ctx, 'pattern', [
      { key: 'intro', name: '認識句型', say: '看一看「' + pt.title + '」怎麼用。', make: function () { return [introSlide(ctx, pt)]; } },
      { key: 'match', name: '前後配對', say: '看圖，選出接在後面最合理的句子。', make: function (r) { return S(pt.match, r).map(function (y) { return Q.matchQuestion(y, r); }); } },
      { key: 'fill', name: '拼句子', say: '把句子的每一塊拖到對的空格裡。', make: function (r) {
        return S(pt.conj, r).map(function (y) { return y.full ? Q.patternFillQuestion(y, pt.key, r) : Q.conjQuestion(y, r); });
      } },
      { key: 'half', name: '說後半句', say: '前半句已經說好了，把後半句說完。', make: function () { return pt.half.map(function (y) { return halfQ(pt, y); }); } },
      { key: 'whole', name: '自己說一句', say: '用「' + pt.title + '」自己說一句話。', make: function () { return pt.whole.map(function (y) { return wholeQ(pt, y); }); } }
    ], function () { run(main, ctx); }, { backHash: '#/' + ctx.lessonId + '/pattern', backText: '回到句型' });
  };
})(this);
