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
    PROBLEMS.filter(p => p.type === 'linear-both').forEach(p => {
      const { length, spacing } = p.animationParams
      expect(p.answer).toBe(length / spacing + 1)
    })
  })

  test('linear-one formula: answer === totalLength / spacing', () => {
    PROBLEMS.filter(p => p.type === 'linear-one').forEach(p => {
      const { length, spacing } = p.animationParams
      expect(p.answer).toBe(length / spacing)
    })
  })

  test('linear-none formula: answer === totalLength / spacing - 1', () => {
    PROBLEMS.filter(p => p.type === 'linear-none').forEach(p => {
      const { length, spacing } = p.animationParams
      expect(p.answer).toBe(length / spacing - 1)
    })
  })

  test('circular formula: answer === perimeter / spacing', () => {
    PROBLEMS.filter(p => p.type === 'circular').forEach(p => {
      const { length, spacing } = p.animationParams
      expect(p.answer).toBe(length / spacing)
    })
  })
})
