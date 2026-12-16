import { describe, it, expect } from 'vitest'
import { timeAgo } from '../src/utils'

describe('timeAgo', () => {
  const now = new Date('2026-01-01T12:00:00Z')

  it('shows seconds', () => {
    expect(timeAgo(now - 42 * 1000, now)).toBe('42 sec')
  })

  it('shows minutes', () => {
    expect(timeAgo(now - 5 * 60 * 1000, now)).toBe('5 min')
  })

  it('shows days', () => {
    expect(timeAgo(now - 3 * 86400 * 1000, now)).toBe('3 day')
  })
})
