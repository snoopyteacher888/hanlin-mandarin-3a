/* 首頁：選哪一冊（二下、三上、三下、四下、五下、六下），下面是那一冊的課次清單，只有開放的課可以點 */
(function (root) {
  var H3A = root.H3A; var h = H3A.ui.h;
  H3A.pages = H3A.pages || {};
  var NAMES = { read: '聽課文', readaloud: '朗讀課文', map: '課文地圖', quiz: '理解提問', review: '錯題複習', test: '單元測驗', hanzi: '認識生字', vocab: '學會語詞', charword: '生字語詞', sentence: '用語詞造句', challenge: '語詞挑戰', idiom: '生字變成語', similar: '形近字', fix: '改錯字', listen: '聽聽看',
    phrase: '短語短句', pattern: '句型', rhetoric: '修辭小偵探', feedback: '老師的批改', redo: '句型修改', team: '團隊競賽',
    gist: '大意小偵探' /* 現在併進理解提問了，舊紀錄還是要看得懂 */ };
  H3A.pages.activityTitle = function (a) { return NAMES[a] || ''; };
  /* 目前看的學期：這次打開網站時點過的，馬上照點的顯示（就算三下還沒有課，也要看得到「準備中」）；
     下次打開網站才照預設規則（H3A.terms.defaultTerm，選過但沒有課的學期不算數）。恐龍頁也用這兩個 */
  var picked = 0;
  H3A.currentTerm = function () { return picked || H3A.terms.defaultTerm(root.H3A_LESSONS || [], H3A.store.get('term', 0)); };
  H3A.pickTerm = function (t) { picked = H3A.terms.norm(t) || 'L'; H3A.store.set('term', H3A.terms.saveTerm(root.H3A_LESSONS || [], t)); };
  H3A.pages.home = function (main, ctx) {
    var grid = h('div', { class: 'lesson-grid' });
    var petWho = ctx.settings.mode === 'class' ? 'class' : (ctx.settings.student || 'guest');
    /* 各年級同一個網站（老師要求）：上方大按鈕切換哪一冊，記住這台裝置上次選的；
       沒選過的話，三下有開放的課就先看三下，不然看三上。三上、三下一定有按鈕，其他冊有課才出現 */
    var T = H3A.terms, all = root.H3A_LESSONS || [];
    var term = H3A.currentTerm();
    main.appendChild(h('div', { class: 'term-tabs', role: 'group', 'aria-label': '選學期' }, T.booksIn(all).map(function (t) {
      return h('button', { type: 'button', class: 'term-tab' + (t === term ? ' is-on' : ''), 'data-term': t, 'aria-pressed': t === term ? 'true' : 'false',
        onclick: function () { H3A.pickTerm(t); ctx.go('#/'); } }, T.termName(t));
    })));
    var shown = T.ofTerm(all, term);
    if (!shown.length) main.appendChild(h('p', { class: 'term-empty' }, T.termName(term) + '的課準備中'));
    shown.forEach(function (l) {
      var n = T.lessonNo(l.id);
      grid.appendChild(h('button', {
        type: 'button', class: 'lesson-card' + (l.open ? '' : ' is-closed'), disabled: !l.open, 'data-lesson': l.id,
        onclick: function () { ctx.go('#/' + l.id); }
      }, h('span', { class: 'lesson-no' }, '第 ' + n + ' 課'), h('span', { class: 'lesson-name' }, l.title),
        l.open ? (H3A.petsUi ? H3A.petsUi.lessonThumbs(petWho, l.id) : null) : h('span', { class: 'soon' }, '即將推出')));
    });
    main.appendChild(grid);
    /* 老師批改過的課次，課次卡上出現「老師已批改」；有退回的句子再加「要修改」 */
    /* 全班模式不顯示（老師要求：全班不需要「老師已批改」） */
    var who = ctx.settings.mode === 'class' ? null : ctx.settings.student;
    if (who && H3A.feedback) H3A.feedback.summary(who).then(function (sum) {
      Object.keys(sum).forEach(function (id) {
        var card = grid.querySelector('[data-lesson="' + id + '"]');
        if (!card || card.disabled) return;
        /* 看過老師的批改、要修改的也都重說了，「老師已批改」就消失（老師要求） */
        if (sum[id].unseen) card.appendChild(h('span', { class: 'fb-badge new' }, '👩‍🏫 老師已批改'));
        if (sum[id].redo) card.appendChild(h('span', { class: 'fb-badge redo' }, '✏️ ' + sum[id].redo + ' 句要修改'));
      });
    });
    /* 學習單印製（老師要求） */
    var me = ctx.settings.mode === 'class' ? H3A.session.studentInfo('class') : ctx.settings.student ? H3A.session.studentInfo(ctx.settings.student) : null;
    main.appendChild(h('div', { class: 'home-tools' },
      h('button', { type: 'button', class: 'btn who-open', onclick: function () { ctx.go('#/who'); } }, me ? me.emoji + ' ' + me.name + '（換人）' : '👤 選擇身分'),
      h('button', { type: 'button', class: 'btn ws-open', onclick: function () { ctx.go('#/worksheet'); } }, '🖨️ 學習單印製'),
      h('button', { type: 'button', class: 'btn pets-open', onclick: function () { ctx.go('#/pets'); } }, ctx.settings.mode === 'class' ? '🦕 全班的恐龍' : '🦕 我的恐龍')));
    /* 每一課孵出來的恐龍都在首頁走來走去（老師要求） */
    var pets = H3A.petsUi && H3A.petsUi.roam(petWho, null);
    if (pets) main.appendChild(pets);
  };
})(this);
