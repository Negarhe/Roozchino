import { describe, expect, it } from 'vitest'
import { taskTitleSchema } from './task-title.schema'

describe('taskTitleSchema', () => {
  it('accepts a valid title', () => {
    expect(taskTitleSchema.parse('خرید کتاب')).toBe('خرید کتاب')
  })

  it('trims surrounding whitespace', () => {
    expect(taskTitleSchema.parse('  خرید کتاب  ')).toBe('خرید کتاب')
  })

  it('rejects an empty title', () => {
    expect(taskTitleSchema.safeParse('').success).toBe(false)
  })

  it('rejects a whitespace-only title', () => {
    expect(taskTitleSchema.safeParse('   ').success).toBe(false)
  })

  it('rejects non-string values', () => {
    expect(taskTitleSchema.safeParse(123).success).toBe(false)
  })
})
