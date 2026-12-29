/* 老師要求：整個網站都不要出現系統貼圖（表情符號），要用自己畫的圖。
   網頁程式和課文資料裡用到的每個表情符號，都要在 icons.js 或 idiomanim.js 找得到圖。 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.join(__dirname, '../..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const EMOJI = /\p{Extended_Pictographic}\p{Emoji_Modifier}?(?:\uFE0F?\u200D\p{Extended_Pictographic}\p{Emoji_Modifier}?)*\uFE0F?/gu;

function load() {
  const el = () => ({ appendChild() {}, append() {}, style: {}, dataset: {} });
  const ctx = { console, setTimeout, H3A: { ui: { h: el } } };
  ctx.window = ctx; ctx.root = ctx;
  ctx.document = { createElement: el, head: el(), body: null, addEventListener() {} };
  vm.createContext(ctx);
  vm.runInContext(read('assets/ui/idiomanim.js'), ctx);
  vm.runInContext(read('assets/ui/icons.js'), ctx);
  return ctx.H3A.ui.iconFor;
}
function walk(dir) {
  return fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap(d =>
    d.isDirectory() ? walk(dir + '/' + d.name) : /\.js$/.test(d.name) ? [dir + '/' + d.name] : []);
}
/* idiomanim 的規則清單會列很多「可能的符號」、恐龍圖鑑的 ♥ 是單色花紋，不是貼圖 */
const files = [...walk('assets'), ...walk('data')].filter(f => !/idiomanim\.js$|dino-book\.js$/.test(f));

test('每個表情符號都有自己畫的圖', () => {
  const iconFor = load(), miss = {};
  for (const f of files) for (const m of read(f).matchAll(EMOJI)) {
    if (/^[©®]/.test(m[0])) continue;
    if (!iconFor(m[0].replace(/\uFE0F$/, ''))) (miss[m[0]] = miss[m[0]] || new Set()).add(f);
  }
  assert.deepEqual(Object.entries(miss).map(([k, s]) => k + ' ' + [...s].join(',')), []);
});

test('下拉選單和 CSS 換不了圖，不可以放表情符號', () => {
  for (const f of walk('assets')) for (const line of read(f).split('\n')) for (const o of line.match(/h\('option'[^)]*\)/g) || [])
    assert.ok(!/\p{Emoji_Presentation}|emoji/u.test(o), f + ' ' + o);
  for (const m of read('assets/style.css').matchAll(/content:\s*"([^"]*)"/g)) assert.ok(!/\p{Emoji_Presentation}/u.test(m[1]), m[0]);
});
