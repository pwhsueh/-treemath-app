import { PROBLEMS } from './problems'

describe('PROBLEMS data', () => {
  test('has at least 16 problems', () => {
    expect(PROBLEMS.length).toBeGreaterThanOrEqual(16)
  })

  test('each problem has required fields', () => {
    const required = ['id', 'type', 'questionType', 'text', 'answer', 'explanation', 'animationParams']
    PROBLEMS.forEach(p => {
      required.forEach(field => {
        expect(p).toHaveProperty(field)
      })
    })
  })

  test('mcq problems have 4 options', () => {
    PROBLEMS.filter(p => p.questionType === 'mcq').forEach(p => {
      expect(p.options).toHaveLength(4)
    })
  })

  test('fill problems have no options field', () => {
    PROBLEMS.filter(p => p.questionType === 'fill').forEach(p => {
      expect(p.options).toBeUndefined()
    })
  })

  test('all answers are numbers', () => {
    PROBLEMS.forEach(p => {
      expect(typeof p.answer).toBe('number')
    })
  })

  test('mcq answers match one of the options when parsed', () => {
    PROBLEMS.filter(p => p.questionType === 'mcq').forEach(p => {
      expect(p.options.map(Number)).toContain(p.answer)
    })
  })

  test('covers all 4 problem types', () => {
    const types = new Set(PROBLEMS.map(p => p.type))
    expect(types).toContain('linear-both')
    expect(types).toContain('linear-one')
    expect(types).toContain('linear-none')
    expect(types).toContain('circular')
  })

  test('linear-both formula: answer === totalLength / spacing + 1', () => {
    PROBLEMS.filter(p => p.type === 'linear-both' && !p.variant).forEach(p => {
      const { length, spacing } = p.animationParams
      expect(p.answer).toBe(length / spacing + 1)
    })
  })

  test('linear-one formula: answer === totalLength / spacing', () => {
    PROBLEMS.filter(p => p.type === 'linear-one' && !p.variant).forEach(p => {
      const { length, spacing } = p.animationParams
      expect(p.answer).toBe(length / spacing)
    })
  })

  test('linear-none formula: answer === totalLength / spacing - 1', () => {
    PROBLEMS.filter(p => p.type === 'linear-none' && !p.variant).forEach(p => {
      const { length, spacing } = p.animationParams
      expect(p.answer).toBe(length / spacing - 1)
    })
  })

  test('circular formula: answer === perimeter / spacing', () => {
    PROBLEMS.filter(p => p.type === 'circular' && !p.variant).forEach(p => {
      const { length, spacing } = p.animationParams
      expect(p.answer).toBe(length / spacing)
    })
  })
})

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
