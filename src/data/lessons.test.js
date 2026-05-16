import { LESSONS } from './lessons'

describe('LESSONS config', () => {
  test('has exactly 4 lessons', () => {
    expect(LESSONS).toHaveLength(4)
  })

  test('each lesson has required fields', () => {
    const requiredFields = ['id', 'title', 'formula', 'steps', 'animationParams', 'example']
    LESSONS.forEach(lesson => {
      requiredFields.forEach(field => {
        expect(lesson).toHaveProperty(field)
      })
    })
  })

  test('lesson ids are the 4 expected types', () => {
    const ids = LESSONS.map(l => l.id)
    expect(ids).toEqual(['linear-both', 'linear-one', 'linear-none', 'circular'])
  })

  test('each lesson has at least 3 steps', () => {
    LESSONS.forEach(lesson => {
      expect(lesson.steps.length).toBeGreaterThanOrEqual(3)
    })
  })
})
