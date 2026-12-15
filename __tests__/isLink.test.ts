import { isLink } from '@/lib/isLink'

describe('isLink', () => {
  it('有効な https URL の場合は true を返す', () => {
    expect(isLink('https://example.com')).toBe(true)
  })

  it('通常の文字列の場合は false を返す', () => {
    expect(isLink('hello world')).toBe(false)
  })

  it('プロトコルのない URL の場合は false を返す', () => {
    expect(isLink('example.com')).toBe(false)
  })

  it('パスとクエリを含む URL の場合は true を返す', () => {
    expect(isLink('https://x.com/user?lang=jp')).toBe(true)
  })
})