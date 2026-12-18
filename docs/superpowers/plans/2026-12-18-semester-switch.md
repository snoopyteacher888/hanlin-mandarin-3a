# 三上／三下同站切換 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 讓同一個網站能放三上（`L01`…）和三下（`B01`…）的課，首頁用「三上｜三下」切換，恐龍、學習單、老師後台都分得出學期，三上的資料原封不動。

**Architecture:** 新增一個純邏輯模組 `assets/core/terms.js`（UMD，掛在 `H3A.terms`），所有「課次編號 → 學期／檔名／課號／顯示文字」都由它算。學期由課次編號第一個字決定（`L` = 1、`B` = 2），`data/lessons.js` 不加欄位。其他檔案只改「讀課次編號」的地方，課次頁和活動不動。

**Tech Stack:** 純 JS（ES5 風格、無打包，`index.html` 依序載 `<script>`）、`node --test` 單元測試、Playwright 端對端測試（`tests/e2e/server.js` 假後台）、Google Apps Script 後台（`backend/Code.gs`，Node 可 require 測試）。

**Spec:** `docs/superpowers/specs/2026-12-18-semester-switch-design.md`

## Global Constraints

- 三上課次編號維持 `L01`～`L12`，資料檔名不變（`data/lesson01.words.js` 等）。
- 三下課次編號 `B01`、`B02`…；資料檔 `data/lessonB01.words.js`、`data/lessonB01.text.js`、`data/lessonB01.enc.js`。
- 首頁標題文字「翰林國語三年級」；`<title>` 改「國語三年級學習樂園」。
- 學期按鈕文字「三上」「三下」；三下沒有任何課時顯示「三下的課準備中」。
- 選過的學期存在這台裝置：`H3A.store` 的 `term` 鍵（值 1 或 2）。
- 預設學期：存過就用存的；沒存過時，三下有任何 `open: true` 的課就是 2，否則 1。
- 學習單標題：「三年級上學期　第 N 課　課名　學輔班學習單」／「三年級下學期　第 N 課……」；若加注音時換行，改用「三年級（上）」「三年級（下）」。
- 老師後台三下題目前綴「三下 第 N 課」，三上照舊「第 N 課」。
- 恐龍照舊存在 `pets.<學生>` 一份、後台 `season` 1 一列；`B` 開頭的課用下學期那批恐龍外觀。
- 不放任何三下真實課文或字詞；測試只用虛構資料。
- 程式註解、文字照 repo 現有風格（繁體中文，標「老師要求」的地方保留）。
- 改完 `assets/`、`data/` 後跑 `node tools/bump_version.mjs`；新加的 `<script>` 也要帶 `?v=`。
- 每個 commit 訊息結尾附：
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01WujgztQPz8hRmhXPziMKq4
  ```

## Review Focus

1. **已經在用的裝置更新後**：localStorage 裡已有三上的星星、錯題、恐龍（`h3a.progress.bear`、`h3a.pets.bear`），更新後首頁、課次頁、恐龍頁照舊顯示，一筆都不少。→ Task 3、Task 4 的測試先放舊資料再檢查。
2. **三下還沒有任何課**（現在的 `data/lessons.js`）：第一次打開網站停在三上，不是一頁灰卡；切到三下看到「三下的課準備中」。→ Task 3。
3. **直接打開三下課次的網址**（`#/B01`）而 `B01` 不在清單或沒開放：照現在的規則回首頁，不報錯。→ Task 2。
4. **舊網址、舊書籤 `#/L06/quiz`**：照舊進到三上第 6 課。→ Task 2。
5. **同學的恐龍（全班模式）**：後台那一列裡同時有 `L01` 和 `B01`，孵出、養大的數量是兩學期相加。→ Task 4。

---

### Task 1: 課次編號工具 `H3A.terms`

**Files:**
- Create: `assets/core/terms.js`
- Modify: `index.html`（在 `assets/core/links.js` 那行後面加 `<script src="assets/core/terms.js?v=…">`，`v` 用現有的版本號）
- Test: `tests/unit/terms.test.js`

**Interfaces:**
- Produces（`require('../../assets/core/terms.js')`，瀏覽器是 `H3A.terms`）：
  - `isLessonId(id: string) → boolean`：`/^[LB]\d\d$/`
  - `termOf(id: string) → 1|2`：`B` 開頭 2，其他 1
  - `fileBase(id: string) → string`：`L01`→`lesson01`、`B01`→`lessonB01`
  - `lessonNo(id: string) → number`：`B03`→3
  - `termName(t: 1|2) → '三上'|'三下'`
  - `gradeTerm(id: string, short?: boolean) → string`：`'三年級上學期'`／`'三年級下學期'`；`short` 為真回 `'三年級（上）'`／`'三年級（下）'`
  - `lessonLabel(id: string) → string`：`L02`→`'第 2 課'`、`B02`→`'三下 第 2 課'`
  - `ofTerm(lessons: {id,open}[], t: 1|2) → 同型陣列`（保持原順序）
  - `defaultTerm(lessons, saved) → 1|2`

- [ ] **Step 1: Write the failing test** `tests/unit/terms.test.js`

```js
const T = require('../../assets/core/terms.js');
test('isLessonId', () => { assert.ok(T.isLessonId('L01')); assert.ok(T.isLessonId('B12')); assert.ok(!T.isLessonId('X01')); assert.ok(!T.isLessonId('B1')); assert.ok(!T.isLessonId('')); assert.ok(!T.isLessonId(undefined)); });
test('termOf / fileBase / lessonNo', () => {
  assert.equal(T.termOf('L06'), 1); assert.equal(T.termOf('B06'), 2);
  assert.equal(T.fileBase('L06'), 'lesson06'); assert.equal(T.fileBase('B06'), 'lessonB06');
  assert.equal(T.lessonNo('B10'), 10);
});
test('names', () => {
  assert.equal(T.termName(1), '三上'); assert.equal(T.termName(2), '三下');
  assert.equal(T.gradeTerm('L01'), '三年級上學期'); assert.equal(T.gradeTerm('B01'), '三年級下學期');
  assert.equal(T.gradeTerm('B01', true), '三年級（下）');
  assert.equal(T.lessonLabel('L02'), '第 2 課'); assert.equal(T.lessonLabel('B02'), '三下 第 2 課');
});
test('ofTerm keeps order', () => {
  const ls = [{ id: 'L01' }, { id: 'B01' }, { id: 'L02' }, { id: 'B02' }];
  assert.deepEqual(T.ofTerm(ls, 1).map(l => l.id), ['L01', 'L02']);
  assert.deepEqual(T.ofTerm(ls, 2).map(l => l.id), ['B01', 'B02']);
});
test('defaultTerm', () => {
  const onlyA = [{ id: 'L01', open: true }];
  const bClosed = onlyA.concat([{ id: 'B01', open: false }]);
  const bOpen = onlyA.concat([{ id: 'B01', open: true }]);
  assert.equal(T.defaultTerm(onlyA, 0), 1);
  assert.equal(T.defaultTerm(bClosed, undefined), 1);
  assert.equal(T.defaultTerm(bOpen, null), 2);
  assert.equal(T.defaultTerm(bOpen, 1), 1, '選過三上就停在三上');
  assert.equal(T.defaultTerm(onlyA, 2), 2, '選過三下就停在三下');
  assert.equal(T.defaultTerm(bOpen, 'x'), 2, '壞掉的值當作沒選過');
});
```
（檔頭照 `tests/unit/links.test.js` 的 `require('node:test')`、`node:assert/strict`。）

- [ ] **Step 2: Run it to verify it fails**
Run: `node --test tests/unit/terms.test.js`
Expected: FAIL，`Cannot find module`

- [ ] **Step 3: Implement `assets/core/terms.js`**，UMD 外殼照 `assets/core/links.js`（瀏覽器掛 `root.H3A.terms`）。

- [ ] **Step 4: Run tests**
Run: `npm test`
Expected: 全部 PASS（原本 428 pass + 新的）

- [ ] **Step 5: Commit** `git add assets/core/terms.js tests/unit/terms.test.js index.html`，訊息「課次編號工具：分辨三上三下」

---

### Task 2: 三下的課讀得到資料、進得去，後台收得下

**Files:**
- Modify: `assets/dataload.js`（三處 `/^L\d\d$/` → `H3A.terms.isLessonId`；三處 `'data/lesson' + id.slice(1)` → `'data/' + H3A.terms.fileBase(id)`）
- Modify: `assets/pages/encrypt.js:128`（檔名改 `H3A.terms.fileBase(lesson.id) + '.enc.js'`）
- Modify: `backend/Code.gs:23`、`backend/Code.gs:122`（`/^L\d{2}$/` → `/^[LB]\d{2}$/`；Apps Script 沒有 `H3A`，直接改正規式）
- Modify: `tests/e2e/server.js`：新選項 `opts.termB`（見下）；公開課文的 404 規則 `^\/data\/lesson\d\d\.text\.js$` 改成 `^\/data\/lessonB?\d\d\.text\.js$`
- Test: `tests/unit/backend.test.js`（加案例）、`tests/e2e/termb.test.js`（新）

**Interfaces:**
- Consumes: Task 1 的 `isLessonId`、`fileBase`
- Produces: `start(port, { termB: true })`：回傳的 `data/lessons.js` 在陣列最後多一課 `{ id: 'B01', title: '測試下學期', open: true }`，`termB: 'closed'` 時同一課但 `open: false`；`/data/lessonB01.words.js` 回傳 `window.H3A_WORDS=window.H3A_WORDS||{};window.H3A_WORDS.B01=` + `JSON.stringify(require('../fixtures/words.fake.js'))` + `;`。Task 3～6 的端對端測試都用這個選項。

- [ ] **Step 1: Write the failing tests**
  - `backend.test.js`：`validateRecord` 對 `lesson: 'B01'` 回 `null`、對 `'X01'` 回 `'bad lesson'`；`validateSpeech`同樣兩案。
  - `termb.test.js`（照 `tests/e2e/roam.test.js` 的開頭，換一個沒用過的 PORT）：
    - `'B01 lesson page loads its own words file'`：`start(PORT, { termB: true })`，訪客身分打開 `#/B01`，等到 `.lc-card`；斷言 `[data-activity="vocab"]` 存在、標題文字含「第 1 課 測試下學期」、`pageerror` 為空。
    - `'closed or unknown B lesson goes home'`：`termB: 'closed'` 打開 `#/B01` → 網址 hash 變回 `#/`；`#/B09` 也一樣。
    - `'old L06 links still work'`：不帶 `termB`，打開 `#/L06` 等到 `.lc-card`，標題含「第 6 課」。

- [ ] **Step 2: Run to verify they fail**
Run: `node --test tests/unit/backend.test.js` → FAIL（B01 回 `'bad lesson'`）
Run: `node --test tests/e2e/termb.test.js` → 第一個 FAIL（B01 不在清單，回首頁）

- [ ] **Step 3: Implement** 上面 Files 列的修改，以及 `server.js` 的 `termB` 選項（處理 `/data/lessons.js` 時把 `];` 換成多一課再 `];`；可以跟 `openLessons` 同時用）。

- [ ] **Step 4: Run tests**
Run: `npm test && node --test tests/e2e/termb.test.js tests/e2e/encrypt.test.js tests/e2e/publictext.test.js`
Expected: 全部 PASS

- [ ] **Step 5: Commit**「三下的課讀得到資料，後台收三下的紀錄」

---

### Task 3: 首頁「三上｜三下」切換

**Files:**
- Modify: `assets/pages/home.js`
- Modify: `assets/router.js:52-53`（首頁標題改「翰林國語三年級」，註解跟著改）
- Modify: `index.html`（`<title>` 改「國語三年級學習樂園」；`description` 改「資源班國語輔助教材：翰林版三年級」）
- Modify: `assets/style.css`（學期按鈕樣式）
- Test: `tests/e2e/termb.test.js`（加案例）

**Interfaces:**
- Consumes: `H3A.terms.ofTerm`、`defaultTerm`、`termName`；`H3A.store.get('term', 0)`／`H3A.store.set('term', n)`
- Produces: DOM：`.term-tabs` 裡兩顆 `button.term-tab[data-term="1"|"2"]`，選到的那顆有 `is-on` 和 `aria-pressed="true"`；三下沒有課時 `.lesson-grid` 前面放 `p.term-empty`「三下的課準備中」（`.lesson-grid` 仍存在但是空的）。

- [ ] **Step 1: Write the failing tests**（`termb.test.js`）
  - `'first visit with no B lessons shows 三上'`：不帶 `termB`；訪客進首頁 → `.term-tab[data-term="1"].is-on` 存在、`.lesson-card` 有 12 張、`.title.brand` 文字是「翰林國語三年級」、`document.title` 是「國語三年級學習樂園」。點 `[data-term="2"]` → `.term-empty` 文字「三下的課準備中」、`.lesson-card` 0 張。
  - `'first visit with an open B lesson shows 三下, choice is remembered'`：`termB: true`；新的 context 進首頁 → 三下亮、只有 1 張卡 `[data-lesson="B01"]`、卡上「第 1 課」「測試下學期」。點三上 → 12 張卡；`reload` 後仍是三上（`H3A.store.get('term')` 為 1）。點 `[data-lesson="L03"]` 進得去 `#/L03`。
  - `'old progress survives'`（Review Focus 1）：`termB: true`；先 `evaluate` 放 `H3A.session.saveSettings({ mode: 'student', student: 'bear', zhuyin: false })`、`H3A.session.saveStars('bear','L01','vocab',3)`、`H3A.session.saveStars('bear','B01','vocab',1)`；打開 `#/L01` → `[data-activity="vocab"]` 那張卡的食物亮 3 個（`.food.on` 數 3）；打開 `#/B01` → 亮 1 個。
  - `'feedback badge still on the right card'`：沿用 `tests/e2e/wordsb.test.js` 裡「老師已批改」（`fb-badge`）測試的做法，換成三下課次 `B01` 的批改，斷言徽章出現在 `[data-lesson="B01"]`，切到三上時三上的卡沒有它。

- [ ] **Step 2: Run to verify they fail**
Run: `node --test tests/e2e/termb.test.js` → 新案例 FAIL（找不到 `.term-tab`）

- [ ] **Step 3: Implement**
  - `home.js`：在 `grid` 前加 `.term-tabs`；目前學期 `t = H3A.terms.defaultTerm(H3A_LESSONS, H3A.store.get('term', 0))`；只畫 `ofTerm(lessons, t)`；按鈕 `onclick` 存 `term` 後 `ctx.go('#/')`（會重畫）；`'第 ' + n + ' 課'` 的 `n` 改用 `H3A.terms.lessonNo`。其他（批改徽章、底下三顆按鈕、恐龍漫步）不動。
  - `style.css`：照示意圖，兩顆膠囊按鈕置中，橘色框（沿用 `.lesson-card` 的橘色），選到的實心橘底白字；觸控高度至少 48px；小螢幕不換行。

- [ ] **Step 4: Run tests**
Run: `npm test && node --test tests/e2e/termb.test.js tests/e2e/flows.test.js tests/e2e/roam.test.js tests/e2e/wordsb.test.js`
Expected: PASS；既有測試若依賴首頁卡數或舊標題，照新規格改斷言（不是刪測試）。

- [ ] **Step 5: Commit**「首頁可以切換三上三下」

---

### Task 4: 恐龍分學期

**Files:**
- Modify: `assets/dino-book.js:7-8`（`info(id, slot, term)`：沒傳 `term` 時，`/^B/` 開頭的課次用 2，否則用原本的 `season`）
- Modify: `assets/pages/pets.js` 的 `page()`（約 412-428 行）
- Test: `tests/e2e/pets.test.js`（加案例）

**Interfaces:**
- Consumes: `H3A.terms.ofTerm`、`termName`；Task 2 的 `termB` 選項
- Produces: 恐龍頁每個學期一個 `section.pet-term[data-term="1"|"2"]`，標題 `h2`「三上的恐龍」／「三下的恐龍」，原本的每課 `section(...)` 放在對應區塊裡；該學期沒有開放的課就不畫那一區。

- [ ] **Step 1: Write the failing tests**（`pets.test.js`）
  - `'B lessons hatch term-2 dinosaurs'`：`page.evaluate(() => [DinoBook.info('L01',0).index, DinoBook.info('B01',0).index])` → `[0, 36]`。
  - `'pets page has a section per term and counts both'`：`termB: true`、學生 bear；放 `pets.bear`：`L01.fed=[40,0,0]`、`B01.fed=[40,40,0]`（用 `H3A.pets.lessonState` 建，`H3A.petsUi.save`）；打開 `#/pets` → `.pet-term[data-term="1"] h2` 是「三上的恐龍」、`[data-term="2"] h2` 是「三下的恐龍」；`.pet-count` 文字含「已經養大 3 / 39 隻」（13 課 × 3）。
  - `'no B lessons → no 三下 section'`：不帶 `termB`，`.pet-term[data-term="2"]` 不存在，`.pet-count` 含「/ 36」。
  - `'friends count both terms'`（Review Focus 5）：全班模式、`termB: true`；先用 cat 身分 save `L01.fed=[40,12,0]`、`B01.fed=[12,0,0]` 讓它 push 到假後台（等 `petsSave` 出現在 `srv.posts`）；換全班模式打開 `#/pets` → `[data-student="cat"] .friend-n` 文字「孵出 3 隻　🏅 養大 1 隻」。
  - 首頁漫步：`roam.test.js` 的首頁案例旁加一案，`B01` 孵出 1 隻 + `L01` 孵出 1 隻 → 首頁 `.roam-dino` 2 隻。

- [ ] **Step 2: Run to verify they fail**
Run: `node --test tests/e2e/pets.test.js tests/e2e/roam.test.js` → 新案例 FAIL

- [ ] **Step 3: Implement** `dino-book.js` 的預設學期；`pets.js page()` 依 `ofTerm` 分兩區畫，`total` 仍是全部開放課數 × 3。`key()`、同步、`roam`、`friendsBar` 不改（資料本來就以課次分開）。

- [ ] **Step 4: Run tests**
Run: `npm test && node --test tests/e2e/pets.test.js tests/e2e/roam.test.js`
Expected: PASS

- [ ] **Step 5: Commit**「恐龍頁分三上三下，三下的課孵出下學期的恐龍」

---

### Task 5: 學習單分學期

**Files:**
- Modify: `assets/pages/worksheet.js`：刪掉 `gradeName()`（76 行），`titleText`、`titleNode` 改用 `H3A.terms.gradeTerm(meta.id)`、`H3A.terms.lessonNo(meta.id)`；課次 `<select>`（約 343 行）改成兩個 `<optgroup label="三上">`／`<optgroup label="三下">`（某學期沒課就不放那組）；89 行的 `n` 也改 `lessonNo`。
- Test: `tests/e2e/worksheet.test.js`（加案例）

**Interfaces:**
- Consumes: `H3A.terms.gradeTerm(id, short)`、`lessonNo`、`ofTerm`、`termName`；Task 2 的 `termB`
- Produces: 無（頁面內部）

- [ ] **Step 1: Write the failing tests**
  - `'worksheet title says the term'`：`termB: true`；打開學習單、選 `L01` → `.ws-title` 文字以「三年級上學期　第 1 課」開頭；選 `B01` → 以「三年級下學期　第 1 課」開頭並含「測試下學期」。
  - `'lesson select is grouped by term'`：`.ws-lesson optgroup` 的 `label` 依序是 `['三上','三下']`；不帶 `termB` 時只有 `['三上']`。
  - `'title fits one line with zhuyin'`：注音打開（照現有 worksheet 測試開注音的方式），選 `L10`（課名最長的「秋千上的婚禮」）→ `.ws-title` 的高度小於 `1.6 ×` 它的 `line-height`（用 `getComputedStyle` 讀）。

- [ ] **Step 2: Run to verify they fail**
Run: `node --test tests/e2e/worksheet.test.js` → 新案例 FAIL

- [ ] **Step 3: Implement**；跑一行測試若不過，`titleText`／`titleNode` 改用 `gradeTerm(id, true)`，測試的期望文字跟著改成「三年級（上）」「三年級（下）」，並在最後回報老師時說明。

- [ ] **Step 4: Run tests**
Run: `node --test tests/e2e/worksheet.test.js`
Expected: PASS

- [ ] **Step 5: Commit**「學習單標題和課次選單分學期」

---

### Task 6: 老師後台分學期 + 老師說明

**Files:**
- Modify: `assets/pages/teacher.js`：篩選列加 `fTerm`（`<select class="big-select" aria-label="學期">`，選項 `value` `''`「全部學期」、`'1'`「三上」、`'2'`「三下」，預設 `String(H3A.terms.defaultTerm(H3A_LESSONS, H3A.store.get('term', 0)))`）；`records` 回來的列表、常錯題目、待批改句子都先用 `H3A.terms.termOf(r.lesson)` 篩；151、180 行的前綴改用 `H3A.terms.lessonLabel`（`L06` 不加前綴的舊規則保留）；`fTerm` 的 `change` 跟 `fStu` 一樣觸發 `load` 和 `loadSpeech`。
- Modify: `docs/teacher-guide.md`：加一節「開始用三下之前：更新後台程式」——打開 Apps Script → 把 `backend/Code.gs` 全部貼上取代 → 部署 → 管理部署作業 → 編輯 → 版本選「新版本」→ 部署（網址不變）；說明沒更新的話三下的成績傳不到後台。標題「國語三上學習樂園」改「國語三年級學習樂園」；試算表名稱照舊不用改。
- Modify: `README.md`：標題改「國語三年級學習樂園（翰林版）」，結構一節補一行「`assets/core/terms.js`：課次編號（`L` 三上、`B` 三下）」。
- Modify: `backend/Code.gs:2` 註解標題同上。
- Test: `tests/e2e/wordsb.test.js`（現有老師後台測試所在，加案例）

**Interfaces:**
- Consumes: `H3A.terms.termOf`、`lessonLabel`、`defaultTerm`；假後台 `records` 回傳所有 `submit` 的紀錄（`server.js` 現有行為）
- Produces: 無

- [ ] **Step 1: Write the failing test** `'teacher dashboard filters by term'`：`termB: true`；用 `page.evaluate` 透過 `H3A.api.call('submit', { record })` 送兩筆假紀錄（`lesson: 'L02'` 和 `lesson: 'B01'`，其他欄位照現有測試送 `submit` 的格式）；登入老師後台（`teacher-pass`）→ 預設「三下」（因為 B01 開放）→ 列表只有 1 筆；選「全部學期」→ 2 筆；選「三上」→ 1 筆。說說看待批改：送一筆 `lesson: 'B01'` 的 speech，`.speech-q` 的題目前綴含「三下 第 1 課」。

- [ ] **Step 2: Run to verify it fails**
Run: `node --test tests/e2e/wordsb.test.js` → FAIL（找不到學期選單）

- [ ] **Step 3: Implement** 上面 Files 列的修改。

- [ ] **Step 4: Run tests**
Run: `npm test && node --test tests/e2e/wordsb.test.js`
Expected: PASS

- [ ] **Step 5: Commit**「老師後台可以選學期；說明加上更新後台步驟」

---

### Task 7: 版本號、全部測試、推上去

**Files:**
- Modify: `index.html`、其他被 `tools/bump_version.mjs` 改到的檔案

- [ ] **Step 1:** Run `node tools/bump_version.mjs`；確認 `index.html` 裡 `assets/core/terms.js` 也有新的 `?v=`。
- [ ] **Step 2:** Run `npm test` → 全部 PASS；Run `npm run e2e -- --trace off`（若 `npm run e2e` 不接受該參數就直接 `npm run e2e`）→ 全部 PASS。有失敗先查原因再修，不可跳過或刪測試。
- [ ] **Step 3:** 用 `node tests/e2e/server.js 8080` 起本機站（加 `termB` 要另寫一行小腳本呼叫 `start(8080, { termB: true })`），用 Playwright 各截一張首頁（三上、三下）和恐龍頁，自己看過版面沒跑掉。
- [ ] **Step 4: Commit**「更新版本號」，`git push -u origin claude/busy-volta-3w19it`
