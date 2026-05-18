# 用 AI 工具開發教學網站：從需求到上線的完整實踐

**分享對象：技術開發團隊**
**專案：TreeMath — 植樹問題互動教學網站**
**日期：2026-05-18**

---

## 一、前言

這次我嘗試了一個完全不同的開發方式：讓 GitHub Copilot CLI 作為「工程主管」，透過 **Superpowers** 技能套件，全程驅動從需求探索到上線的每個環節。以下分享整個流程的觀察與心得。

---

## 二、需求釐清：Brainstorming Skill

過去開發前常跳過需求討論直接下手，這次改用 **`brainstorming` skill**，AI 以「一次一問」的方式引導釐清：

- 目標是教學還是練習，還是兩者都要？
- 要涵蓋哪些題型（直線/環形）？
- 互動方式偏向動畫展示還是步驟說明？

這個過程強迫我在動手之前先想清楚邊界，最終輸出一份 **設計規格文件（spec）** 存入 repo，讓後續每個實作 agent 都能對齊同一份 source of truth。

> **關鍵收穫：** spec 文件不是文書作業，它是 agent 的「合約」。沒有 spec，AI 容易自行發揮；有了 spec，偏差會在 review 階段立即被捕捉。

---

## 三、實作計畫：Writing Plans Skill

需求確認後，用 **`writing-plans` skill** 產生詳細的 14 任務計畫，每個 task 包含：

- 精確的檔案路徑（`src/components/TeachingPage/FormulaCard/FormulaCard.jsx`）
- 完整的測試程式碼（不是「請寫測試」，而是**直接給出測試**）
- 完整的實作程式碼
- 預期的 CI 輸出
- Git commit message

這份計畫文件本身就是一份可執行的工程文件，不依賴開發者對系統的先備知識。

> **關鍵收穫：** 計畫的品質決定執行的效率。「寫好的計畫」比「直接叫 AI 開始」省下更多來回的調整時間。

---

## 四、Subagent-Driven Development（SDD）

這次最核心的嘗試：**`subagent-driven-development` skill**。

### 架構概念

```
主控 AI（協調者）
    ├── 實作 subagent（執行一個 task）
    ├── Spec reviewer subagent（驗證符合規格）
    └── Code quality reviewer subagent（驗證程式品質）
```

每個 task 走一個完整循環：實作 → spec 審查 → 品質審查 → 修正 → 下一個 task。

### 實際效果

- **Task 隔離：** 每個 subagent 只拿到它需要的上下文，不會被其他 task 的歷史干擾
- **平行執行：** 無相依關係的 task 同時派發（Task 2~5 同時跑，Task 6/7/8/10 同時跑），大幅縮短時間
- **兩段式 review：** spec 審查和品質審查分開，各有明確標準。這次抓到的問題包括：
  - Canvas cleanup 未在 unmount 時取消 animation frame（memory leak）
  - `key={i}` 的 React anti-pattern
  - Mock 未在 `beforeEach` reset 導致測試污染

> **關鍵收穫：** 「派任務給 AI」和「讓 AI 做完整工作流程」是兩回事。SDD 的價值在於強制走完 review loop，而不只是產出程式碼。

---

## 五、TDD 實踐

所有 task 都遵循 **Red → Green → Commit** 的 TDD 流程：

```
1. 先寫失敗的測試（Red）
2. 跑測試確認它確實失敗
3. 寫最少的實作讓測試通過（Green）
4. 跑測試確認通過
5. Commit
```

### 測試策略

| 層次 | 工具 | 範例 |
|---|---|---|
| 資料層 | Vitest | 公式驗證（`answer === length/spacing + 1`） |
| Hook 層 | Vitest + renderHook | `usePracticeSession` 狀態機轉換 |
| 元件層 | Testing Library | 渲染測試、事件互動 |
| 整合層 | Testing Library | App shell + 頁面切換 |

### Canvas 的特殊處理

jsdom 不支援 Canvas API，測試中用 `vi.mock()` 整個替換 `AnimationCanvas`：

```jsx
vi.mock('../AnimationCanvas/AnimationCanvas', () => ({
  default: () => <div data-testid="animation-canvas" />
}))
```

這讓上層的 `TeachingPage` 可以正常測試，不被底層的繪圖邏輯干擾。

> **關鍵收穫：** TDD 不只是「先寫測試」，更是強迫你**思考介面邊界**。測試難寫，通常是設計有問題的訊號。

---

## 六、Bug 修正流程

上線後的 bug 修正也很有趣，例如「間距標籤數量錯誤」：

1. 使用者截圖回報：linear-one 有 4 個間隔但只顯示 3 個「間距」字樣
2. 直接讀 `drawLinear.js` 原始碼定位問題（迴圈邊界 `i < actualVisible - 1`）
3. 修正邏輯：在最後一棵樹到右端點之間補上標籤
4. 測試通過 → build → deploy

整個從定位到上線不到 3 分鐘。

---

## 七、部署：Firebase Hosting

最終部署用 Firebase CLI，流程完全自動化：

```bash
npm run build          # Vite 打包
firebase deploy --only hosting  # 上傳 dist/
```

建立專案（`treemath-app`）、設定 `firebase.json`、首次部署，全程由 AI 執行。

**Live URL：** https://treemath-app.web.app

---

## 八、整體心得

### 效果顯著的部分

| 面向 | 傳統方式 | AI + SDD |
|---|---|---|
| 需求確認 | 開會討論、記憶式 | 結構化問答 → spec 文件 |
| 平行開發 | 人工協調分工 | 自動派發 subagent |
| Code Review | PR + 人工審查 | 每個 task 有 spec + quality 兩段 review |
| Bug 定位 | 翻 log、加 console.log | 直接讀原始碼分析邊界條件 |

### 值得注意的限制

1. **AI 不替你思考需求。** Brainstorming 問的問題品質決定 spec 品質，spec 品質決定一切。
2. **計畫文件要夠具體。** 「TBD」、「適當的錯誤處理」這類模糊指令在 SDD 中會直接失敗。
3. **Review 不能省。** 這次品質問題幾乎都是在 review 階段而非實作階段發現的。

### 適合的應用場景

- 有明確 spec 的功能開發（元件、API、資料層）
- 需要大量測試的模組
- 有清楚邊界的獨立功能

---

## 九、結語

這次最大的體會是：**AI 工具讓開發者從「寫程式的人」變成「定義問題的人」。**

寫程式這件事的難度降低了，但「想清楚要做什麼、怎麼驗證做對了」的難度反而上升。這不是壞事——這才是工程師本來最應該花時間的地方。

Superpowers 的 SDD + TDD 工作流，本質上是把好的工程實踐（spec、review、test-first）制度化，讓 AI 在這個框架內高速執行，而不是讓 AI 自由發揮。

> 善用 AI 的關鍵不是「讓它做更多」，而是「給它更好的約束」。
