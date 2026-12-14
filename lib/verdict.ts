export type Verdict = { key: string; cls: string }

export function getVerdict(pct: number): Verdict {
  if (pct > 80) return { key: 'yesHigh', cls: 'green' }
  if (pct >= 59) return { key: 'yesMid', cls: 'lightgreen' }
  if (pct >= 41) return { key: 'uncertain', cls: 'yellow' }
  if (pct >= 20) return { key: 'noMid', cls: 'lightred' }
  return { key: 'noLow', cls: 'red' }
}