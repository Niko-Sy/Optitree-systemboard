// Daily generation trend - last 30 days
const startDate = new Date('2026-03-23')
export const mockDailyTrend = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(startDate)
  d.setDate(d.getDate() + i)
  const values = [
    15, 18, 12, 20, 22, 17, 19, 24, 21, 16, 23, 25, 19, 22, 27, 24, 20, 28,
    26, 22, 30, 27, 23, 31, 29, 25, 33, 30, 38, 43,
  ]
  return {
    date: `${d.getMonth() + 1}/${d.getDate()}`,
    count: values[i],
  }
})

export type DailyTrend = { date: string; count: number }

// Accuracy trend across versions
export const mockAccuracyTrend = [
  { label: 'v1.0', structureRate: 72.4, jsonRate: 65.8, expertRate: 58.2 },
  { label: 'v1.1', structureRate: 75.6, jsonRate: 70.2, expertRate: 63.5 },
  { label: 'v1.2', structureRate: 78.9, jsonRate: 74.1, expertRate: 67.8 },
  { label: 'v1.5', structureRate: 83.2, jsonRate: 79.6, expertRate: 74.3 },
  { label: 'v1.8', structureRate: 87.4, jsonRate: 84.2, expertRate: 80.1 },
  { label: 'v2.0', structureRate: 91.5, jsonRate: 90.3, expertRate: 86.7 },
  { label: '当前', structureRate: 94.2, jsonRate: 93.1, expertRate: 91.2 },
]

export type AccuracyTrend = {
  label: string
  structureRate: number
  jsonRate: number
  expertRate: number
}

// Latency distribution
export const mockLatencyDistribution = [
  { bucket: '<10s', count: 18, fill: '#6366f1' },
  { bucket: '10–20s', count: 312, fill: '#22c55e' },
  { bucket: '20–30s', count: 89, fill: '#f59e0b' },
  { bucket: '>30s', count: 27, fill: '#ef4444' },
]

export type LatencyBucket = { bucket: string; count: number; fill: string }

// Stage breakdown (pie chart)
export const mockStageBreakdown = [
  { name: 'RAG检索子树', value: 35, color: '#6366f1' },
  { name: '校验聚合', value: 24, color: '#22c55e' },
  { name: 'LLM抽取', value: 23, color: '#f59e0b' },
  { name: '骨架生成', value: 18, color: '#0ea5e9' },
]

export type StageBreakdown = { name: string; value: number; color: string }

// Time range datasets for daily trend
export const mockDailyTrendRanges: Record<'7D' | '30D', typeof mockDailyTrend> = {
  '7D': mockDailyTrend.slice(-7),
  '30D': mockDailyTrend,
}
