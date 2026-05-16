# 植樹問題變形題型 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 新增「反算路長」（12 題）與「道路兩側」（9 題）兩種變形至 PROBLEMS 陣列，總題庫從 16 題擴充至 37 題。

**Architecture:** 純資料層變更。在 `src/data/problems.js` 新增 21 筆題目（加入選填欄位 `variant: 'reverse' | 'double-side'`），並在 `src/data/problems.test.js` 新增對應公式驗證測試。不修改任何 React 元件。

**Tech Stack:** Vitest（測試）、純 JS 資料模組

---

### Task 1：新增反算路長題目（reverse variant，12 題）

**Files:**
- Modify: `src/data/problems.js`（在現有陣列末尾追加）
- Modify: `src/data/problems.test.js`

- [ ] **Step 1：先在 `problems.test.js` 新增反算題測試**

在 `src/data/problems.test.js` 現有測試後追加：

```js
describe('reverse variant problems', () => {
  const reverseProblems = PROBLEMS.filter(p => p.variant === 'reverse')

  test('有 12 題 reverse 變形', () => {
    expect(reverseProblems).toHaveLength(12)
  })

  test('每題都有 variant、type、answer、explanation 欄位', () => {
    reverseProblems.forEach(p => {
      expect(p.variant).toBe('reverse')
      expect(p.type).toBeDefined()
      expect(typeof p.answer).toBe('number')
      expect(p.explanation).toBeTruthy()
    })
  })

  test('linear-both reverse：answer === (treeCount - 1) * spacing', () => {
    const problems = reverseProblems.filter(p => p.type === 'linear-both')
    expect(problems).toHaveLength(3)
    problems.forEach(p => {
      const { treeCount, spacing } = p.reverseParams
      expect(p.answer).toBe((treeCount - 1) * spacing)
    })
  })

  test('linear-one reverse：answer === treeCount * spacing', () => {
    const problems = reverseProblems.filter(p => p.type === 'linear-one')
    expect(problems).toHaveLength(3)
    problems.forEach(p => {
      const { treeCount, spacing } = p.reverseParams
      expect(p.answer).toBe(treeCount * spacing)
    })
  })

  test('linear-none reverse：answer === (treeCount + 1) * spacing', () => {
    const problems = reverseProblems.filter(p => p.type === 'linear-none')
    expect(problems).toHaveLength(3)
    problems.forEach(p => {
      const { treeCount, spacing } = p.reverseParams
      expect(p.answer).toBe((treeCount + 1) * spacing)
    })
  })

  test('circular reverse：answer === treeCount * spacing', () => {
    const problems = reverseProblems.filter(p => p.type === 'circular')
    expect(problems).toHaveLength(3)
    problems.forEach(p => {
      const { treeCount, spacing } = p.reverseParams
      expect(p.answer).toBe(treeCount * spacing)
    })
  })
})
```

注意：新增 `reverseParams: { treeCount, spacing }` 欄位供測試驗證用。

- [ ] **Step 2：執行測試，確認新測試 FAIL**

```bash
npm test -- --run src/data/problems.test.js
```

預期：新增的 reverse 相關測試失敗（filter 回傳空陣列）。

- [ ] **Step 3：在 `problems.js` 末尾追加 12 題 reverse 題目**

在 `src/data/problems.js` 的 `PROBLEMS` 陣列末尾，`]` 之前追加：

```js
  // --- reverse variant: 給棵數求路長 ---

  // linear-both reverse: 路長 = (棵數 - 1) × 間距
  {
    id: 'lb-r-01', type: 'linear-both', variant: 'reverse', questionType: 'mcq',
    text: '一條路兩端都種樹，每隔 10 公尺種一棵，共種了 6 棵，這條路長幾公尺？',
    options: ['40', '50', '60', '70'],
    answer: 50,
    explanation: '兩端都種，棵數 = 間隔數 + 1 → 間隔數 = 6 − 1 = 5，路長 = 5 × 10 = 50 公尺',
    reverseParams: { treeCount: 6, spacing: 10 },
    animationParams: { mode: 'linear-both', treeCount: 6 },
  },
  {
    id: 'lb-r-02', type: 'linear-both', variant: 'reverse', questionType: 'fill',
    text: '一條路兩端都種樹，每隔 5 公尺種一棵，共種了 9 棵，這條路長幾公尺？',
    answer: 40,
    explanation: '間隔數 = 9 − 1 = 8，路長 = 8 × 5 = 40 公尺',
    reverseParams: { treeCount: 9, spacing: 5 },
    animationParams: { mode: 'linear-both', treeCount: 9 },
  },
  {
    id: 'lb-r-03', type: 'linear-both', variant: 'reverse', questionType: 'mcq',
    text: '一條路兩端都種樹，每隔 8 公尺種一棵，共種了 5 棵，這條路長幾公尺？',
    options: ['24', '32', '40', '48'],
    answer: 32,
    explanation: '間隔數 = 5 − 1 = 4，路長 = 4 × 8 = 32 公尺',
    reverseParams: { treeCount: 5, spacing: 8 },
    animationParams: { mode: 'linear-both', treeCount: 5 },
  },

  // linear-one reverse: 路長 = 棵數 × 間距
  {
    id: 'lo-r-01', type: 'linear-one', variant: 'reverse', questionType: 'mcq',
    text: '一條路只在起點種樹，每隔 6 公尺種一棵，共種了 7 棵，這條路長幾公尺？',
    options: ['36', '42', '48', '54'],
    answer: 42,
    explanation: '只植一端，棵數 = 間隔數 → 路長 = 7 × 6 = 42 公尺',
    reverseParams: { treeCount: 7, spacing: 6 },
    animationParams: { mode: 'linear-one', treeCount: 7 },
  },
  {
    id: 'lo-r-02', type: 'linear-one', variant: 'reverse', questionType: 'fill',
    text: '一條路只在起點種樹，每隔 9 公尺種一棵，共種了 5 棵，這條路長幾公尺？',
    answer: 45,
    explanation: '棵數 = 間隔數 → 路長 = 5 × 9 = 45 公尺',
    reverseParams: { treeCount: 5, spacing: 9 },
    animationParams: { mode: 'linear-one', treeCount: 5 },
  },
  {
    id: 'lo-r-03', type: 'linear-one', variant: 'reverse', questionType: 'mcq',
    text: '一條路只在起點種樹，每隔 4 公尺種一棵，共種了 8 棵，這條路長幾公尺？',
    options: ['24', '28', '32', '36'],
    answer: 32,
    explanation: '棵數 = 間隔數 → 路長 = 8 × 4 = 32 公尺',
    reverseParams: { treeCount: 8, spacing: 4 },
    animationParams: { mode: 'linear-one', treeCount: 8 },
  },

  // linear-none reverse: 路長 = (棵數 + 1) × 間距
  {
    id: 'ln-r-01', type: 'linear-none', variant: 'reverse', questionType: 'mcq',
    text: '一條路兩端都不種樹，每隔 10 公尺種一棵，共種了 4 棵，這條路長幾公尺？',
    options: ['40', '50', '60', '70'],
    answer: 50,
    explanation: '兩端不植，棵數 = 間隔數 − 1 → 間隔數 = 4 + 1 = 5，路長 = 5 × 10 = 50 公尺',
    reverseParams: { treeCount: 4, spacing: 10 },
    animationParams: { mode: 'linear-none', treeCount: 4 },
  },
  {
    id: 'ln-r-02', type: 'linear-none', variant: 'reverse', questionType: 'fill',
    text: '一條路兩端都不種樹，每隔 7 公尺種一棵，共種了 6 棵，這條路長幾公尺？',
    answer: 49,
    explanation: '間隔數 = 6 + 1 = 7，路長 = 7 × 7 = 49 公尺',
    reverseParams: { treeCount: 6, spacing: 7 },
    animationParams: { mode: 'linear-none', treeCount: 6 },
  },
  {
    id: 'ln-r-03', type: 'linear-none', variant: 'reverse', questionType: 'mcq',
    text: '一條路兩端都不種樹，每隔 8 公尺種一棵，共種了 3 棵，這條路長幾公尺？',
    options: ['24', '32', '40', '48'],
    answer: 32,
    explanation: '間隔數 = 3 + 1 = 4，路長 = 4 × 8 = 32 公尺',
    reverseParams: { treeCount: 3, spacing: 8 },
    animationParams: { mode: 'linear-none', treeCount: 3 },
  },

  // circular reverse: 周長 = 棵數 × 間距
  {
    id: 'ci-r-01', type: 'circular', variant: 'reverse', questionType: 'mcq',
    text: '一個圓形廣場種了 8 棵樹，每棵間距 5 公尺，廣場的周長是幾公尺？',
    options: ['35', '40', '45', '50'],
    answer: 40,
    explanation: '環形植樹，棵數 = 間隔數 → 周長 = 8 × 5 = 40 公尺',
    reverseParams: { treeCount: 8, spacing: 5 },
    animationParams: { mode: 'circular', treeCount: 8 },
  },
  {
    id: 'ci-r-02', type: 'circular', variant: 'reverse', questionType: 'fill',
    text: '一個圓形花壇種了 6 棵樹，每棵間距 9 公尺，花壇的周長是幾公尺？',
    answer: 54,
    explanation: '周長 = 棵數 × 間距 = 6 × 9 = 54 公尺',
    reverseParams: { treeCount: 6, spacing: 9 },
    animationParams: { mode: 'circular', treeCount: 6 },
  },
  {
    id: 'ci-r-03', type: 'circular', variant: 'reverse', questionType: 'mcq',
    text: '一個圓形跑道種了 10 棵樹，每棵間距 7 公尺，跑道的周長是幾公尺？',
    options: ['60', '70', '80', '90'],
    answer: 70,
    explanation: '周長 = 棵數 × 間距 = 10 × 7 = 70 公尺',
    reverseParams: { treeCount: 10, spacing: 7 },
    animationParams: { mode: 'circular', treeCount: 10 },
  },
```

- [ ] **Step 4：執行測試，確認 reverse 測試全部通過**

```bash
npm test -- --run src/data/problems.test.js
```

預期：所有 reverse 相關測試 PASS。

- [ ] **Step 5：Commit**

```bash
git add src/data/problems.js src/data/problems.test.js
git commit -m "feat: add 12 reverse variant problems (give trees, find length)

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
```

---

### Task 2：新增道路兩側題目（double-side variant，9 題）

**Files:**
- Modify: `src/data/problems.js`
- Modify: `src/data/problems.test.js`

- [ ] **Step 1：在 `problems.test.js` 新增 double-side 測試**

在 `src/data/problems.test.js` 的 reverse describe 後追加：

```js
describe('double-side variant problems', () => {
  const dsProblems = PROBLEMS.filter(p => p.variant === 'double-side')

  test('有 9 題 double-side 變形', () => {
    expect(dsProblems).toHaveLength(9)
  })

  test('每題都有 variant、type、answer、explanation 欄位', () => {
    dsProblems.forEach(p => {
      expect(p.variant).toBe('double-side')
      expect(['linear-both', 'linear-one', 'linear-none']).toContain(p.type)
      expect(typeof p.answer).toBe('number')
      expect(p.explanation).toBeTruthy()
    })
  })

  test('linear-both double-side：answer === ((length/spacing) + 1) * 2', () => {
    const problems = dsProblems.filter(p => p.type === 'linear-both')
    expect(problems).toHaveLength(3)
    problems.forEach(p => {
      const { length, spacing } = p.animationParams
      expect(p.answer).toBe(((length / spacing) + 1) * 2)
    })
  })

  test('linear-one double-side：answer === (length/spacing) * 2', () => {
    const problems = dsProblems.filter(p => p.type === 'linear-one')
    expect(problems).toHaveLength(3)
    problems.forEach(p => {
      const { length, spacing } = p.animationParams
      expect(p.answer).toBe((length / spacing) * 2)
    })
  })

  test('linear-none double-side：answer === ((length/spacing) - 1) * 2', () => {
    const problems = dsProblems.filter(p => p.type === 'linear-none')
    expect(problems).toHaveLength(3)
    problems.forEach(p => {
      const { length, spacing } = p.animationParams
      expect(p.answer).toBe(((length / spacing) - 1) * 2)
    })
  })
})
```

- [ ] **Step 2：執行測試，確認新測試 FAIL**

```bash
npm test -- --run src/data/problems.test.js
```

預期：新增的 double-side 相關測試失敗。

- [ ] **Step 3：在 `problems.js` 末尾追加 9 題 double-side 題目**

在 reverse 題之後，`]` 之前追加：

```js
  // --- double-side variant: 道路兩側各種一排 ---

  // linear-both double-side: 總棵數 = ((長 ÷ 距) + 1) × 2
  {
    id: 'lb-d-01', type: 'linear-both', variant: 'double-side', questionType: 'mcq',
    text: '一條路長 80 公尺，每隔 10 公尺種一棵樹，兩端都種，道路兩側各種一排，共需幾棵？',
    options: ['16', '18', '20', '22'],
    answer: 18,
    explanation: '單側：80 ÷ 10 = 8 個間隔，兩端都種 → 8 + 1 = 9 棵；兩側合計：9 × 2 = 18 棵',
    animationParams: { mode: 'linear-both', length: 80, spacing: 10 },
  },
  {
    id: 'lb-d-02', type: 'linear-both', variant: 'double-side', questionType: 'fill',
    text: '一條路長 60 公尺，每隔 5 公尺種一棵樹，兩端都種，道路兩側各種一排，共需幾棵？',
    answer: 26,
    explanation: '單側：60 ÷ 5 = 12 個間隔 → 12 + 1 = 13 棵；兩側合計：13 × 2 = 26 棵',
    animationParams: { mode: 'linear-both', length: 60, spacing: 5 },
  },
  {
    id: 'lb-d-03', type: 'linear-both', variant: 'double-side', questionType: 'mcq',
    text: '一條路長 56 公尺，每隔 8 公尺種一棵樹，兩端都種，道路兩側各種一排，共需幾棵？',
    options: ['14', '16', '18', '20'],
    answer: 16,
    explanation: '單側：56 ÷ 8 = 7 個間隔 → 7 + 1 = 8 棵；兩側合計：8 × 2 = 16 棵',
    animationParams: { mode: 'linear-both', length: 56, spacing: 8 },
  },

  // linear-one double-side: 總棵數 = (長 ÷ 距) × 2
  {
    id: 'lo-d-01', type: 'linear-one', variant: 'double-side', questionType: 'mcq',
    text: '一條路長 40 公尺，每隔 8 公尺種一棵樹，只在起點種，道路兩側各種一排，共需幾棵？',
    options: ['8', '10', '12', '14'],
    answer: 10,
    explanation: '單側：40 ÷ 8 = 5 棵；兩側合計：5 × 2 = 10 棵',
    animationParams: { mode: 'linear-one', length: 40, spacing: 8 },
  },
  {
    id: 'lo-d-02', type: 'linear-one', variant: 'double-side', questionType: 'fill',
    text: '一條路長 54 公尺，每隔 9 公尺種一棵樹，只在起點種，道路兩側各種一排，共需幾棵？',
    answer: 12,
    explanation: '單側：54 ÷ 9 = 6 棵；兩側合計：6 × 2 = 12 棵',
    animationParams: { mode: 'linear-one', length: 54, spacing: 9 },
  },
  {
    id: 'lo-d-03', type: 'linear-one', variant: 'double-side', questionType: 'mcq',
    text: '一條路長 35 公尺，每隔 5 公尺種一棵樹，只在起點種，道路兩側各種一排，共需幾棵？',
    options: ['12', '14', '16', '18'],
    answer: 14,
    explanation: '單側：35 ÷ 5 = 7 棵；兩側合計：7 × 2 = 14 棵',
    animationParams: { mode: 'linear-one', length: 35, spacing: 5 },
  },

  // linear-none double-side: 總棵數 = ((長 ÷ 距) - 1) × 2
  {
    id: 'ln-d-01', type: 'linear-none', variant: 'double-side', questionType: 'mcq',
    text: '一條路長 60 公尺，每隔 10 公尺種一棵樹，兩端都不種，道路兩側各種一排，共需幾棵？',
    options: ['8', '10', '12', '14'],
    answer: 10,
    explanation: '單側：60 ÷ 10 = 6 個間隔 → 6 − 1 = 5 棵；兩側合計：5 × 2 = 10 棵',
    animationParams: { mode: 'linear-none', length: 60, spacing: 10 },
  },
  {
    id: 'ln-d-02', type: 'linear-none', variant: 'double-side', questionType: 'fill',
    text: '一條路長 72 公尺，每隔 9 公尺種一棵樹，兩端都不種，道路兩側各種一排，共需幾棵？',
    answer: 14,
    explanation: '單側：72 ÷ 9 = 8 個間隔 → 8 − 1 = 7 棵；兩側合計：7 × 2 = 14 棵',
    animationParams: { mode: 'linear-none', length: 72, spacing: 9 },
  },
  {
    id: 'ln-d-03', type: 'linear-none', variant: 'double-side', questionType: 'mcq',
    text: '一條路長 45 公尺，每隔 5 公尺種一棵樹，兩端都不種，道路兩側各種一排，共需幾棵？',
    options: ['12', '14', '16', '18'],
    answer: 16,
    explanation: '單側：45 ÷ 5 = 9 個間隔 → 9 − 1 = 8 棵；兩側合計：8 × 2 = 16 棵',
    animationParams: { mode: 'linear-none', length: 45, spacing: 5 },
  },
```

- [ ] **Step 4：更新總數測試並執行**

檢查 `problems.test.js` 是否有 `toHaveLength(16)` 的總數測試，若有則改為 `toHaveLength(37)`。

```bash
npm test -- --run src/data/problems.test.js
```

預期：全部測試 PASS。

- [ ] **Step 5：執行完整測試套件**

```bash
npm test -- --run
```

預期：全部 65+ 個測試通過，無回歸。

- [ ] **Step 6：Commit**

```bash
git add src/data/problems.js src/data/problems.test.js
git commit -m "feat: add 9 double-side variant problems (both sides of road)

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
```

---

### Task 3：Build 並部署至 Firebase

**Files:** 無程式碼變更，僅建置與部署。

- [ ] **Step 1：Build**

```bash
cd /Users/PWHsueh/Documents/VibeCoding/github_copilot_cli_labs
npm run build
```

預期：`dist/` 目錄產生，無錯誤。

- [ ] **Step 2：確認 firebase.json 和 .firebaserc 已 committed**

```bash
git status
```

若未追蹤，執行：

```bash
git add firebase.json .firebaserc
git commit -m "chore: add Firebase hosting config

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
```

- [ ] **Step 3：Deploy**

```bash
firebase deploy --only hosting
```

預期：
```
✔ Deploy complete!
Hosting URL: https://treemath-app.web.app
```
