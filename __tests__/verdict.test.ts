import { getVerdict } from '@/lib/verdict'

describe('getVerdict', () => {
  it('80% を超える場合は yesHigh を返す', () => {
    expect(getVerdict(81).key).toBe('yesHigh')
    expect(getVerdict(81).cls).toBe('green')
  })
  it('59% から 80% の場合は yesMid を返す', () => {
    expect(getVerdict(59).key).toBe('yesMid')
    expect(getVerdict(80).key).toBe('yesMid')
  })
  it('41% から 58% の場合は uncertain を返す', () => {
    expect(getVerdict(41).key).toBe('uncertain')
    expect(getVerdict(58).key).toBe('uncertain')
  })
  it('20% から 40% の場合は noMid を返す', () => {
    expect(getVerdict(20).key).toBe('noMid')
    expect(getVerdict(40).key).toBe('noMid')
  })
  it('20% 未満の場合は noLow を返す', () => {
    expect(getVerdict(19).key).toBe('noLow')
    expect(getVerdict(0).key).toBe('noLow')
  })
})