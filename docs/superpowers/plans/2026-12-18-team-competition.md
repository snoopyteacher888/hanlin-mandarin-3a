# 團隊競賽模式 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 全班模式的課次頁多一個「🏆 團隊競賽」：紅藍兩隊輪流答 10 題（全班常錯的題為主），結束後全班恐龍得食物。

**Architecture:** 後台 `classStats` 把作答紀錄裡每一題的答錯率算好（不含名字、不用密碼）。前端純邏輯放在 `assets/core/team.js`（出題挑選、計分、獎勵，可在 node 測試），畫面放在 `assets/pages/team.js`（分隊 → 比賽 → 結束）。題目用現有的 `H3A.wordq.findWordQuestion` 和 `H3A.wordq.speakQuestion` 依題號重建。

**Tech Stack:** ES5 靜態網站（`H3A.ui.h`）、Google Apps Script 後台、node:test 單元測試、Playwright e2e。

**Spec:** `docs/superpowers/specs/2026-12-18-team-competition-design.md`

## Global Constraints

- 只在全班模式（`ctx.settings.mode === 'class'`）出現入口卡；個人模式不顯示。
- 2 隊：紅隊 `red`、藍隊 `blue`。一場 10 題，紅藍輪流（紅先）。
- 計分：答對 1 分；難題 2 分。第二次答對拿一半（0.5／1）。
- 難題：全班答錯率 ≥ 0.4（至少 3 位不同學生做過），或說說看題。
- 約 7 題常錯題＋3 題隨機；說說看最多 2 題。
- 倒數：選擇題 20 秒、說說看 40 秒，可暫停。時間到＝這次沒答對。
- 競賽結果不送 `submit`／`speech`、不加星星、不進錯題複習。
- `classStats` 回傳只有題號和數字，不含學生 id 或名字。
- 共用檔在 hanlin-mandarin-3a 開發，再同步到 2a、4a、5a、6a（6a 的 store prefix 是 `k6a.`，不要寫死 `h3a.`）。
- 文案用繁體中文，三年級看得懂。

## Review Focus

- 這一課全班還沒有任何紀錄（或後台連不上）→ 10 題全部隨機，比賽照常開始。
- 這一課沒有說說看資料（例如沒有 pattern／phrase）→ 10 題都是選擇題，不會卡住或少題。
- 選擇題不夠 10 題 → 題數 = 能湊到的題數（至少 2 題），不重複出題。
- 暫停中按選項 → 不作答；繼續後倒數從暫停時的秒數接著走。
- 有一隊 0 人 → 「開始比賽」按鈕不能按。

---

### Task 1: 後台 `classStats`

**Files:**
- Modify: `backend/Code.gs`
- Modify: `tests/e2e/server.js`（假後台加 `classStats`）
- Test: `tests/unit/backend.test.js`

**Interfaces:**
- Produces: `classStats(rows, lesson) -> { [qid]: { n: number, wrong: number, students: number } }`（rows 是 `fromRow` 後的紀錄）；action `classStats` `{ lesson }` → `{ stats }`，公開、不檢查 token。

- [ ] **Step 1: Write the failing test** in `tests/unit/backend.test.js`

```js
test('classStats counts first-try per question, no names', () => {
  const rows = [
    { student: 'bear', lesson: 'L01', items: [{ q: 'v1', result: 'first' }, { q: 'v2', result: 'hint1' }] },
    { student: 'cat', lesson: 'L01', items: [{ q: 'v2', result: 'taught' }, { q: 's1', result: 'pending', status: 'pending' }] },
    { student: 'dog', lesson: 'L02', items: [{ q: 'v1', result: 'hint1' }] }
  ];
  const s = B.classStats(rows, 'L01');
  assert.deepEqual(s.v1, { n: 1, wrong: 0, students: 1 });
  assert.deepEqual(s.v2, { n: 2, wrong: 2, students: 2 });
  assert.equal(s.s1, undefined);
  assert.ok(!JSON.stringify(s).includes('bear'));
});
```

- [ ] **Step 2: Run** `npm test` → FAIL（`B.classStats is not a function`）
- [ ] **Step 3: Implement** `classStats` in `Code.gs`：只算 `r.lesson === lesson`；略過有 `status` 的項目（說說看）；`wrong` = `result !== 'first'`；`students` = 不同 student 數。加進 `module.exports`。`doPost` 加 `if (action === 'classStats')`：讀 `recordsSheet()` → `fromRow` → `classStats`，用 `CacheService.getScriptCache()` 以 `'cs_' + lesson` 快取 300 秒；lesson 不符 `/^L\d\d$/` 回 `{ error: 'BAD_LESSON' }`。
- [ ] **Step 4:** 假後台 `tests/e2e/server.js` 加：`if (msg.action === 'classStats') return res.end(JSON.stringify({ stats: B.classStats(posts.filter(p => p.action === 'submit').map(p => p.record), msg.lesson) }));`
- [ ] **Step 5: Run** `npm test` → PASS
- [ ] **Step 6: Commit**（依 repo 的 commit 慣例）

### Task 2: 競賽邏輯 `assets/core/team.js`

**Files:**
- Create: `assets/core/team.js`（UMD，和 `assets/core/pets.js` 同樣的外殼；瀏覽器掛在 `H3A.team`）
- Modify: `index.html`（在 `assets/core/pets.js` 後面加 script，帶相同 `?v=`）
- Test: `tests/unit/team.test.js`

**Interfaces:**
- Consumes: Task 1 的 stats 形狀。
- Produces:
  - `pickQuestions(cands, stats, rnd, n=10) -> [{ id, kind: 'choice'|'speak', hard: boolean }]`；`cands` = `[{ id, kind }]`
  - `points(hard, attempt) -> number`（attempt 1 或 2；第二次一半）
  - `teamOf(turnIndex) -> 'red'|'blue'`（偶數紅、奇數藍）
  - `teamFood(score, winner) -> { leaf?, berry?, gold? }`
  - 常數 `HARD_RATE = 0.4, MIN_STUDENTS = 3, HARD_SLOTS = 7, MAX_SPEAK = 2, TIME = { choice: 20, speak: 40 }`

- [ ] **Step 1: Write the failing tests**

```js
const T = require('../../assets/core/team.js');
const seq = () => { let i = 0; return () => ((i++ * 0.37) % 1); };
const cands = [...Array(20)].map((_, i) => ({ id: 'c' + i, kind: 'choice' })).concat([{ id: 's1', kind: 'speak' }, { id: 's2', kind: 'speak' }, { id: 's3', kind: 'speak' }]);
test('hard-first: common wrong questions come first and are marked hard', () => {
  const stats = { c5: { n: 10, wrong: 8, students: 5 }, c6: { n: 10, wrong: 5, students: 4 }, c7: { n: 2, wrong: 2, students: 2 }, c8: { n: 10, wrong: 1, students: 5 } };
  const qs = T.pickQuestions(cands, stats, seq());
  assert.equal(qs.length, 10);
  assert.ok(qs.find(q => q.id === 'c5').hard);
  assert.ok(qs.find(q => q.id === 'c6').hard);
  assert.ok(!qs.some(q => q.id === 'c7' && q.hard));
  assert.equal(new Set(qs.map(q => q.id)).size, 10);
  assert.ok(qs.filter(q => q.kind === 'speak').length <= 2);
  qs.filter(q => q.kind === 'speak').forEach(q => assert.ok(q.hard));
});
test('no stats: still 10 random questions', () => { assert.equal(T.pickQuestions(cands, {}, seq()).length, 10); });
test('no speak data: all choice, still 10', () => { const qs = T.pickQuestions(cands.filter(c => c.kind === 'choice'), {}, seq()); assert.equal(qs.length, 10); assert.ok(qs.every(q => q.kind === 'choice')); });
test('few candidates: returns what exists', () => { assert.equal(T.pickQuestions(cands.slice(0, 4), {}, seq()).length, 4); });
test('points', () => { assert.equal(T.points(false, 1), 1); assert.equal(T.points(true, 1), 2); assert.equal(T.points(false, 2), 0.5); assert.equal(T.points(true, 2), 1); });
test('turns alternate red first', () => { assert.deepEqual([0, 1, 2].map(T.teamOf), ['red', 'blue', 'red']); });
test('team food: everyone gets food, winner gets a gold', () => {
  assert.deepEqual(T.teamFood(4, true), { berry: 2, gold: 1 });
  assert.deepEqual(T.teamFood(4, false), { berry: 2 });
  assert.deepEqual(T.teamFood(0, false), { leaf: 1 });
});
```

（`teamFood(score, winner)`：`berry = Math.floor(score / 2)`；berry 為 0 給 `leaf: 1`；winner 加 `gold: 1`。平手時兩隊都傳 `winner = true`。）

- [ ] **Step 2: Run** `npm test` → FAIL（找不到模組）
- [ ] **Step 3: Implement** `pickQuestions`：
  1. 算每題 `rate = wrong / n`（`students >= MIN_STUDENTS` 才算；否則沒有 rate）。
  2. 有 rate 的題目依 rate 由高到低，取前 `HARD_SLOTS` 題（說說看最多 `MAX_SPEAK`）。
  3. 剩下的名額從其餘題目用 `rnd` 洗牌補滿（說說看上限照算）。
  4. `hard = kind === 'speak' || rate >= HARD_RATE`。
  5. 最後用 `rnd` 洗牌，讓難題不會全擠在前面。
- [ ] **Step 4: Run** `npm test` → PASS
- [ ] **Step 5: Commit**

### Task 3: 比賽畫面 `assets/pages/team.js`＋入口

**Files:**
- Create: `assets/pages/team.js`（`H3A.pages.team = function (main, ctx)`）
- Modify: `assets/router.js`（`ACTIVITIES` 和 `NO_KEY` 加 `'team'`）
- Modify: `assets/pages/home.js`（`NAMES.team = '團隊競賽'`）
- Modify: `assets/pages/lesson.js`（全班模式在 SECTIONS 之前加一區「🏆 團隊競賽」卡，`data-activity="team"`）
- Modify: `assets/pages/pets.js`（新增並匯出 `teamReward(lessonId, got)`：把 `got` 加進 `'class'` 這一課的 `inv`，`save('class', ...)`，回傳 got）
- Modify: `assets/style.css`（`.team-*` 樣式）
- Modify: `index.html`（加 `assets/pages/team.js` script）
- Test: `tests/e2e/team.test.js`

**Interfaces:**
- Consumes: `H3A.team.*`（Task 2）、action `classStats`（Task 1）、`H3A.session.roster()`、`H3A.wordq.findWordQuestion(words, id, rnd)`、`H3A.wordq.speakQuestion(item, rule, prompt)`、`H3A.petsUi.teamReward`。
- Produces: 頁面 DOM 掛勾給測試用：
  - 分隊：`.team-setup`、`.team-pick[data-student]`（`data-team` = `red|blue|''`）、`.team-random`、`.team-start`（兩隊都有人才 enabled）
  - 比賽：`.team-board .score-red`／`.score-blue`、`.team-turn[data-team]`、`.team-timer`、`.team-pause`、`.team-hard`、選擇題 `.team-opt[data-i]`、說說看 `.team-ok`／`.team-no`、`.team-retry`（「換一位同學再試一次」）、`.team-answer`（公布答案）、`.team-next`
  - 結束：`.team-end`、`.team-winner`、`.team-again`

候選題目（`cands`）：
- 選擇題：走訪 `ctx.words` 裡所有帶 `id` 的項目（hanzi、vocab、similar、charwords、listen、wh、phrase.pick/choose、pattern[].match/conj、rhetoric.quiz、rhetoric.cards[].yesno/pick；similar 另加 `'sw-' + id`），用 `findWordQuestion` 建出來，只留 `!q.type && !q.drag && q.options`。
- 說說看：`phrase.say`、`phrase.make`、`pattern[].half`、`pattern[].whole`，和 `pattern.js`／`phrase.js` 一樣用 `speakQuestion` 建（題目文字照抄那兩個檔）。

比賽流程：
- 輪到的隊伍：`teamOf(index)`；畫面加 `.turn-red`／`.turn-blue` 底色。
- 選擇題：點 `.team-opt` → 對：加 `points(hard, attempt)` 分、音效、`.team-next`；錯：attempt 1 → 顯示 `.team-retry`，按下後同一隊重新倒數（attempt 2）；attempt 2 也錯 → `.team-answer` 顯示並念出正確答案，再 `.team-next`。
- 說說看：顯示題目＋前半句＋可展開的「參考說法」；老師按 `.team-ok`／`.team-no`，規則同上。
- 倒數：每秒更新 `.team-timer`；`.team-pause` 切換暫停／繼續；歸零當作這次答錯。
- 分隊記在 `H3A.store` 的 `'teamSplit'`（`{ [studentId]: 'red'|'blue' }`），下次預設沿用。

- [ ] **Step 1: Write the failing e2e test** `tests/e2e/team.test.js`（PORT 8196；假語音和 `wordsb.test.js` 的 `page()` 一樣）：
  - 學生模式課次頁沒有 `[data-activity="team"]`；全班模式有。
  - 分隊：一開始 `.team-start` disabled；把 bear 點到紅、cat 點兩下到藍後 enabled。
  - 先送兩筆 `submit` 讓某一題 3 位學生都答錯 → 這題在比賽中出現且有 `.team-hard`。
  - 第 1 題（紅隊）點正確選項 → `.score-red` 是 1 或 2。
  - 第 2 題（藍隊）點錯 → 出現 `.team-retry`；按下後點對 → `.score-blue` 是 0.5 或 1。
  - 按 `.team-pause` 後等 1.5 秒，`.team-timer` 數字不變。
  - 跑完全部題目 → `.team-end`、`.team-winner` 出現；`H3A.petsUi.load('class')` 這一課的 `inv` 有增加。
  - `srv.posts` 沒有因為比賽多出 `submit`；沒有 pageerror。
- [ ] **Step 2: Run** `node --test tests/e2e/team.test.js` → FAIL
- [ ] **Step 3: Implement** 上面 Files 列的每一項。
- [ ] **Step 4: Run** `node --test tests/e2e/team.test.js` → PASS；`npm test` → PASS；`node --test tests/e2e/flows.test.js` → PASS
- [ ] **Step 5:** 截圖看分隊、比賽（紅隊回合、難題）、結束三個畫面（1280×800）。
- [ ] **Step 6: Commit**

### Task 4: 同步到其他 4 個網站並上線

**Files:** 2a、4a、5a、6a 的同樣檔案

- [ ] **Step 1:** 每個 repo `git pull --rebase`；`assets/core/team.js`、`assets/pages/team.js`、`tests/unit/team.test.js`、`tests/e2e/team.test.js` 直接複製；其他修改過的檔先確認和 3a HEAD 一樣才整檔複製，不一樣就用 `git diff` 的 patch 套用（`router.js`、`style.css`、`index.html`、`tests/e2e/server.js` 各 repo 不同）。`backend/Code.gs` 五個 repo 一樣，直接複製。
- [ ] **Step 2:** 每個 repo 依序跑 `npm test`、`node --test tests/e2e/team.test.js`、`node --test tests/e2e/flows.test.js` → 全部 PASS（不要平行跑，port 會撞）。
- [ ] **Step 3:** 每個 repo bump 版本、commit、push。
- [ ] **Step 4:** 帶老師更新五個後台（貼上新的 `Code.gs` → 部署 → 管理部署 → 編輯 → 建立新版本）；更新後用 curl 對每個後台送 `{"action":"classStats","lesson":"L01"}`，確認回傳 `stats`。
