# TreeMath — 植樹問題互動教學網站

> 專為小學生設計的植樹問題互動教學與練習平台，涵蓋直線植樹、環形植樹、反算路長與道路兩側等四大題型。

🌐 **Live Demo：** [https://treemath-app.web.app](https://treemath-app.web.app)

---

## 功能特色

- **教學模式**：公式展示 + 步驟說明 + Canvas 動畫，直觀呈現植樹邏輯
- **練習模式**：37 道題目（選擇題 + 填充題），包含：
  - 直線植樹（兩端都種 / 只種一端 / 兩端都不種）
  - 環形植樹
  - 反算路長（給棵數和間距，求路長）
  - 道路兩側植樹
- **即時回饋**：答對/答錯立即顯示解析，含分數統計

---

## 技術架構

| 技術 | 用途 |
|---|---|
| React 18 + Vite | 前端框架 |
| Vitest + Testing Library | 單元與元件測試（76 tests） |
| Canvas API | 植樹動畫 |
| CSS Modules | 元件樣式隔離 |
| Firebase Hosting | 靜態站台部署 |

---

## 本地啟動

```bash
npm install
npm run dev        # 開發伺服器 http://localhost:5173
npm test           # 執行測試
npm run build      # 建置 dist/
```

## 部署至 Firebase

```bash
npm run build
firebase deploy --only hosting
```

---

## 開發說明

本專案由 **GitHub Copilot CLI + Superpowers 技能套件** 全程驅動，採用完整的 AI 輔助工程流程：

### 開發流程

```
Brainstorming Skill  →  Writing Plans Skill  →  Subagent-Driven Development  →  Firebase Deploy
（需求釐清 + spec）     （14 任務計畫）          （每 task: 實作 → spec審查 → 品質審查）
```

### 重點實踐

1. **規格先行**：需求透過 `brainstorming` skill 結構化問答，輸出 spec 文件作為所有 agent 的合約
2. **TDD**：所有 task 遵循 Red → Green → Commit，canvas 用 `vi.mock()` 替換解決 jsdom 限制
3. **SDD（Subagent-Driven Development）**：無相依 task 平行派發，每個 task 有兩段式 review（spec + quality）
4. **Bug 修正**：截圖回報 → 定位原始碼 → 修正 → 測試 → deploy，平均 3 分鐘內完成

> 詳細開發心得請見 [`docs/2026-05-18-ai-development-retrospective.md`](docs/2026-05-18-ai-development-retrospective.md)

---

## 專案結構

```
src/
├── data/           # 題目與課程資料（37 problems, 4 lessons）
├── hooks/          # usePracticeSession（useReducer 狀態機）
└── components/
    ├── Sidebar/
    ├── TeachingPage/
    │   ├── AnimationCanvas/   # Canvas 動畫（drawLinear, drawCircular）
    │   ├── FormulaCard/
    │   ├── LessonNav/
    │   └── StepList/
    └── PracticePage/
        ├── QuestionCard/
        ├── FeedbackPanel/
        ├── ScoreTracker/
        └── SessionResult/
```
