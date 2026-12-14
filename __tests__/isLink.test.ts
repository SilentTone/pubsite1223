import { isLink } from '@/lib/isLink'

describe('isLink', () => {
  it('returns true for a valid https URL', () => {
    expect(isLink('https://example.com')).toBe(true)
  })

  it('returns false for a plain string', () => {
    expect(isLink('hello world')).toBe(false)
  })

  it('returns false for a URL without protocol', () => {
    expect(isLink('example.com')).toBe(false)
  })

  it('returns true for a URL with path and query', () => {
    expect(isLink('https://x.com/user?lang=jp')).toBe(true)
  })
})