export const LESSONS = [
  {
    id: 'linear-both',
    title: '直線植樹（兩端都植）',
    description: '在道路的兩個端點都種樹',
    formula: '棵數 = 間隔數 + 1',
    steps: [
      '計算間隔數：全長 ÷ 間距 = 間隔數',
      '兩端都種，棵數 = 間隔數 + 1',
      '代入數字，求出答案',
    ],
    animationParams: { mode: 'linear-both', treeCount: 5 },
    example: '全長 40 公尺，間距 10 公尺 → 4 個間隔，4 + 1 = 5 棵',
  },
  {
    id: 'linear-one',
    title: '直線植樹（只植一端）',
    description: '只在道路的一個端點種樹',
    formula: '棵數 = 間隔數',
    steps: [
      '計算間隔數：全長 ÷ 間距 = 間隔數',
      '只植一端，棵數 = 間隔數（不需加 1）',
      '代入數字，求出答案',
    ],
    animationParams: { mode: 'linear-one', treeCount: 4 },
    example: '全長 40 公尺，間距 10 公尺 → 4 個間隔，共 4 棵',
  },
  {
    id: 'linear-none',
    title: '直線植樹（兩端都不植）',
    description: '道路的兩個端點都不種樹',
    formula: '棵數 = 間隔數 − 1',
    steps: [
      '計算間隔數：全長 ÷ 間距 = 間隔數',
      '兩端都不植，棵數 = 間隔數 − 1',
      '代入數字，求出答案',
    ],
    animationParams: { mode: 'linear-none', treeCount: 3 },
    example: '全長 40 公尺，間距 10 公尺 → 4 個間隔，4 − 1 = 3 棵',
  },
  {
    id: 'circular',
    title: '環形植樹',
    description: '沿著封閉環形路線種樹',
    formula: '棵數 = 間隔數',
    steps: [
      '計算間隔數：周長 ÷ 間距 = 間隔數',
      '環形首尾相連，棵數 = 間隔數（不需加 1）',
      '代入數字，求出答案',
    ],
    animationParams: { mode: 'circular', treeCount: 6 },
    example: '周長 60 公尺，間距 10 公尺 → 6 個間隔，共 6 棵',
  },
]
