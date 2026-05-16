export const PROBLEMS = [
  // --- linear-both (兩端都植): answer = length/spacing + 1 ---
  {
    id: 'lb-01', type: 'linear-both', questionType: 'mcq',
    text: '一條路長 100 公尺，每隔 10 公尺種一棵樹，兩端都種，共需幾棵樹？',
    options: ['9', '10', '11', '12'],
    answer: 11,
    explanation: '100 ÷ 10 = 10 個間隔，兩端都種 → 10 + 1 = 11 棵',
    animationParams: { mode: 'linear-both', length: 100, spacing: 10 },
  },
  {
    id: 'lb-02', type: 'linear-both', questionType: 'fill',
    text: '一條路長 60 公尺，每隔 5 公尺種一棵樹，兩端都種，共需幾棵樹？',
    answer: 13,
    explanation: '60 ÷ 5 = 12 個間隔，兩端都種 → 12 + 1 = 13 棵',
    animationParams: { mode: 'linear-both', length: 60, spacing: 5 },
  },
  {
    id: 'lb-03', type: 'linear-both', questionType: 'mcq',
    text: '一條路長 40 公尺，每隔 8 公尺種一棵樹，兩端都種，共需幾棵樹？',
    options: ['4', '5', '6', '7'],
    answer: 6,
    explanation: '40 ÷ 8 = 5 個間隔，兩端都種 → 5 + 1 = 6 棵',
    animationParams: { mode: 'linear-both', length: 40, spacing: 8 },
  },
  {
    id: 'lb-04', type: 'linear-both', questionType: 'fill',
    text: '一條路長 90 公尺，每隔 6 公尺種一棵樹，兩端都種，共需幾棵樹？',
    answer: 16,
    explanation: '90 ÷ 6 = 15 個間隔，兩端都種 → 15 + 1 = 16 棵',
    animationParams: { mode: 'linear-both', length: 90, spacing: 6 },
  },

  // --- linear-one (只植一端): answer = length/spacing ---
  {
    id: 'lo-01', type: 'linear-one', questionType: 'mcq',
    text: '一條路長 50 公尺，每隔 10 公尺種一棵樹，只在起點種，終點不種，共需幾棵樹？',
    options: ['4', '5', '6', '7'],
    answer: 5,
    explanation: '50 ÷ 10 = 5 個間隔，只植一端 → 棵數 = 間隔數 = 5 棵',
    animationParams: { mode: 'linear-one', length: 50, spacing: 10 },
  },
  {
    id: 'lo-02', type: 'linear-one', questionType: 'fill',
    text: '一條路長 48 公尺，每隔 6 公尺種一棵樹，只在起點種，終點不種，共需幾棵樹？',
    answer: 8,
    explanation: '48 ÷ 6 = 8 個間隔，只植一端 → 棵數 = 8 棵',
    animationParams: { mode: 'linear-one', length: 48, spacing: 6 },
  },
  {
    id: 'lo-03', type: 'linear-one', questionType: 'mcq',
    text: '一條路長 70 公尺，每隔 7 公尺種一棵樹，只在起點種，終點不種，共需幾棵樹？',
    options: ['8', '9', '10', '11'],
    answer: 10,
    explanation: '70 ÷ 7 = 10 個間隔，只植一端 → 棵數 = 10 棵',
    animationParams: { mode: 'linear-one', length: 70, spacing: 7 },
  },
  {
    id: 'lo-04', type: 'linear-one', questionType: 'fill',
    text: '一條路長 36 公尺，每隔 4 公尺種一棵樹，只在起點種，終點不種，共需幾棵樹？',
    answer: 9,
    explanation: '36 ÷ 4 = 9 個間隔，只植一端 → 棵數 = 9 棵',
    animationParams: { mode: 'linear-one', length: 36, spacing: 4 },
  },

  // --- linear-none (兩端都不植): answer = length/spacing - 1 ---
  {
    id: 'ln-01', type: 'linear-none', questionType: 'mcq',
    text: '一條路長 60 公尺，每隔 10 公尺種一棵樹，兩端都不種，共需幾棵樹？',
    options: ['4', '5', '6', '7'],
    answer: 5,
    explanation: '60 ÷ 10 = 6 個間隔，兩端都不植 → 6 − 1 = 5 棵',
    animationParams: { mode: 'linear-none', length: 60, spacing: 10 },
  },
  {
    id: 'ln-02', type: 'linear-none', questionType: 'fill',
    text: '一條路長 80 公尺，每隔 8 公尺種一棵樹，兩端都不種，共需幾棵樹？',
    answer: 9,
    explanation: '80 ÷ 8 = 10 個間隔，兩端都不植 → 10 − 1 = 9 棵',
    animationParams: { mode: 'linear-none', length: 80, spacing: 8 },
  },
  {
    id: 'ln-03', type: 'linear-none', questionType: 'mcq',
    text: '一條路長 56 公尺，每隔 7 公尺種一棵樹，兩端都不種，共需幾棵樹？',
    options: ['6', '7', '8', '9'],
    answer: 7,
    explanation: '56 ÷ 7 = 8 個間隔，兩端都不植 → 8 − 1 = 7 棵',
    animationParams: { mode: 'linear-none', length: 56, spacing: 7 },
  },
  {
    id: 'ln-04', type: 'linear-none', questionType: 'fill',
    text: '一條路長 45 公尺，每隔 5 公尺種一棵樹，兩端都不種，共需幾棵樹？',
    answer: 8,
    explanation: '45 ÷ 5 = 9 個間隔，兩端都不植 → 9 − 1 = 8 棵',
    animationParams: { mode: 'linear-none', length: 45, spacing: 5 },
  },

  // --- circular (環形): answer = length/spacing ---
  {
    id: 'ci-01', type: 'circular', questionType: 'mcq',
    text: '一個圓形廣場周長 60 公尺，每隔 5 公尺種一棵樹，共需幾棵樹？',
    options: ['10', '11', '12', '13'],
    answer: 12,
    explanation: '60 ÷ 5 = 12 個間隔，環形植樹 → 棵數 = 間隔數 = 12 棵',
    animationParams: { mode: 'circular', length: 60, spacing: 5 },
  },
  {
    id: 'ci-02', type: 'circular', questionType: 'fill',
    text: '一個圓形花壇周長 40 公尺，每隔 8 公尺種一棵樹，共需幾棵樹？',
    answer: 5,
    explanation: '40 ÷ 8 = 5 個間隔，環形植樹 → 棵數 = 5 棵',
    animationParams: { mode: 'circular', length: 40, spacing: 8 },
  },
  {
    id: 'ci-03', type: 'circular', questionType: 'mcq',
    text: '一個圓形跑道周長 100 公尺，每隔 10 公尺種一棵樹，共需幾棵樹？',
    options: ['8', '9', '10', '11'],
    answer: 10,
    explanation: '100 ÷ 10 = 10 個間隔，環形植樹 → 棵數 = 10 棵',
    animationParams: { mode: 'circular', length: 100, spacing: 10 },
  },
  {
    id: 'ci-04', type: 'circular', questionType: 'fill',
    text: '一個圓形操場周長 72 公尺，每隔 6 公尺種一棵樹，共需幾棵樹？',
    answer: 12,
    explanation: '72 ÷ 6 = 12 個間隔，環形植樹 → 棵數 = 12 棵',
    animationParams: { mode: 'circular', length: 72, spacing: 6 },
  },
]
