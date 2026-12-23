const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
global.window = global;
const ids = fs.readdirSync(path.join(__dirname, '../../data')).map(f => (f.match(/^lesson(B?\d\d)\.words\.js$/) || [])[1]).filter(Boolean);
const ACTS = ['in', 'out', 'mv', 'jump', 'shake', 'wig', 'bob', 'pop', 'spin', 'grow', 'bow', 'fall'];
const BG = ['room', 'school', 'park', 'home', 'sky', 'night', 'farm', 'sea', 'snow', 'desk'];

/* 成語小動畫（老師要求：每個成語都有）：演員、動作都要寫對，不然畫面會少東西 */
for (const n of ids) {
  const w = require(`../../data/lesson${n}.words.js`);
  for (const x of w.idioms || []) {
    test(`idiom anim L${n} ${x.idiom}`, () => {
      const A = x.anim;
      assert.ok(A && A.a && A.s, '缺動畫');
      assert.ok(BG.includes(A.bg), '背景 ' + A.bg);
      for (const [k, d] of Object.entries(A.a)) {
        assert.equal(typeof d[0], 'string'); assert.ok(d[0].length > 0, k);
        assert.ok([d[1], d[2], d[3]].every(v => typeof v === 'number'), k);
        assert.ok(d[3] > 0 && d[3] <= 30, k + ' 大小');
        for (const f of d.slice(4)) assert.ok(f === '' || f === 'h' || f === 'f' || (/^as:/.test(f) && A.a[f.slice(3)]), k + ' ' + f);
      }
      assert.ok(A.s.length >= 3 && A.s.length <= 6, '段數');
      for (const [cap, steps] of A.s) {
        assert.ok(cap && !cap.includes('＿') && cap.length <= 30, cap);
        for (const st of steps) {
          assert.ok(ACTS.includes(st[0]), st[0]);
          assert.ok(A.a[st[1]], cap + ' 沒有演員 ' + st[1]);
          if (st[0] === 'mv') assert.ok(Array.isArray(st[2]) && st[2].length >= 2, cap);
        }
      }
    });
  }
}

/* anim.fix（讓畫面對得上旁白的補充，見 idiomanim.js 的 finish）：
   換了背景就是整個重畫，沒寫到的角色和段落會空掉，所以每一段都要寫、角色都要列 */
const FIX_ACTS = [...ACTS, 'shine', 'shoot', 'deliver', 'mood', 'up'];
const MOODS = ['happy', 'sad', 'cry', 'angry', 'wow', 'tired', 'sleep', 'think'];
for (const f of fs.readdirSync(path.join(__dirname, '../../data')).filter(f => /^lesson.*\.words\.js$/.test(f))) {
  test(`idiom anim fix ${f}`, () => {
    for (const x of require('../../data/' + f).idioms || []) {
      const A = x.anim, F = A && A.fix; if (!F) continue;
      if (F.bg) assert.ok(BG.includes(F.bg), x.idiom + ' 背景');
      for (const [i, steps] of Object.entries(F.s || {})) {
        assert.ok(+i >= 1 && +i <= A.s.length, x.idiom + ' 第' + i + '段');
        for (const st of steps) {
          assert.ok(FIX_ACTS.includes(st[0]), x.idiom + ' ' + st[0]);
          if (st[0] === 'mood') assert.ok(MOODS.includes(st[2]), x.idiom + ' ' + st[2]);
          if (F.bg) assert.ok((F.a || {})[st[1]], x.idiom + ' 換背景後沒有演員 ' + st[1]);
        }
      }
      if (F.bg) A.s.forEach((s, i) => assert.ok(((F.s || {})[i + 1] || []).length, x.idiom + ' 換背景後第' + (i + 1) + '段是空的'));
    }
  });
}
