import { getVerdict } from '@/lib/verdict'

describe('getVerdict', () => {
  it('returns yesHigh above 80%', () => {
    expect(getVerdict(81).key).toBe('yesHigh')
    expect(getVerdict(81).cls).toBe('green')
  })
  it('returns yesMid from 59 to 80%', () => {
    expect(getVerdict(59).key).toBe('yesMid')
    expect(getVerdict(80).key).toBe('yesMid')
  })
  it('returns uncertain from 41 to 58%', () => {
    expect(getVerdict(41).key).toBe('uncertain')
    expect(getVerdict(58).key).toBe('uncertain')
  })
  it('returns noMid from 20 to 40%', () => {
    expect(getVerdict(20).key).toBe('noMid')
    expect(getVerdict(40).key).toBe('noMid')
  })
  it('returns noLow below 20%', () => {
    expect(getVerdict(19).key).toBe('noLow')
    expect(getVerdict(0).key).toBe('noLow')
  })
})