# 植樹問題變形題型設計規格

**日期：** 2026-05-16  
**範疇：** 新增「反算路長」與「道路兩側」兩種變形題型至練習題庫

---

## 背景

現有題庫 16 題，全為「已知路長＋間距，求棵數」的標準題型。  
使用者要求新增兩種變形，讓學生從不同角度練習植樹問題的公式運用。

---

## 新增題型說明

### 變形 1：反算路長（`variant: 'reverse'`）

已知棵數與間距，反推路長或周長。

| 題型 (`type`) | 已知 | 求 | 公式 |
|---|---|---|---|
| `linear-both` | 棵數、間距 | 路長 | 路長 = (棵數 − 1) × 間距 |
| `linear-one` | 棵數、間距 | 路長 | 路長 = 棵數 × 間距 |
| `linear-none` | 棵數、間距 | 路長 | 路長 = (棵數 + 1) × 間距 |
| `circular` | 棵數、間距 | 周長 | 周長 = 棵數 × 間距 |

各類型各 3 題，共 **12 題**（MCQ 與 fill-in 混合）。

**範例題目（linear-both reverse）：**
> 「一條路兩端都種樹，每隔 10 公尺種一棵，共種了 6 棵，這條路長幾公尺？」  
> 答案：(6 − 1) × 10 = 50 公尺

### 變形 2：道路兩側（`variant: 'double-side'`）

道路兩側各種一排樹，求兩側合計棵數（= 單側棵數 × 2）。

| 題型 (`type`) | 已知 | 求 | 公式 |
|---|---|---|---|
| `linear-both` | 路長、間距 | 兩側總棵數 | ((路長 ÷ 間距) + 1) × 2 |
| `linear-one` | 路長、間距 | 兩側總棵數 | (路長 ÷ 間距) × 2 |
| `linear-none` | 路長、間距 | 兩側總棵數 | ((路長 ÷ 間距) − 1) × 2 |

各類型各 3 題，共 **9 題**（MCQ 與 fill-in 混合）。

**範例題目（linear-both double-side）：**
> 「一條路長 40 公尺，每隔 8 公尺種一棵樹，兩端都種，道路兩側各種一排，共需幾棵？」  
> 答案：((40 ÷ 8) + 1) × 2 = 6 × 2 = 12 棵

---

## 資料結構

現有 `PROBLEMS` 陣列中每筆題目新增選填欄位 `variant`：

```js
{
  id: 'lb-r-01',
  type: 'linear-both',       // 沿用現有類型
  variant: 'reverse',        // 新增：'reverse' | 'double-side'（標準題不加此欄）
  questionType: 'mcq',       // 同現有
  text: '...',
  options: ['...'],          // MCQ 才有
  answer: 50,                // 數字答案（路長單位：公尺；棵數單位：棵）
  explanation: '...',
  animationParams: { ... },
}
```

`variant` 欄位為選填；現有 16 題不加此欄，視同 `'standard'`。

---

## 範疇

### 包含
- 新增 12 題（reverse）+ 9 題（double-side）至 `src/data/problems.js`
- 新增對應的公式驗證測試至 `src/data/problems.test.js`
- 答案單位：reverse 題答案為公尺（路長），double-side 題答案為棵數

### 不包含
- 不修改任何 React 元件（QuestionCard、FeedbackPanel、PracticePage 等皆不變）
- 不新增課程教學頁（TeachingPage 只教標準型，不新增 reverse/double-side 的教學單元）
- 不新增題型篩選功能（所有題目混合出現）

---

## 測試策略

`problems.test.js` 新增驗證：

1. **reverse 公式驗證**：對每種 type，確認 `answer === (trees - 1) * spacing`（或對應公式）
2. **double-side 公式驗證**：確認 `answer === singleSide * 2`
3. **題目總數**：確認 PROBLEMS 長度為 37
4. **必要欄位**：所有新題有 id、type、variant、questionType、text、answer、explanation
