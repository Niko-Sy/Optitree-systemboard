export type LogLevel = 'success' | 'info' | 'warning' | 'process'

export interface LogEntry {
  id: string
  timestamp: string
  level: LogLevel
  message: string
}

const now = new Date()
const t = (offsetSeconds: number) => {
  const d = new Date(now.getTime() - offsetSeconds * 1000)
  return d.toTimeString().slice(0, 8)
}

export const mockInitialLogs: LogEntry[] = [
  { id: 'log-1247', timestamp: t(0),    level: 'success', message: '案例#1247 生成完成  耗时 16.2s' },
  { id: 'log-1246b', timestamp: t(335), level: 'success', message: '案例#1246 骨架协议通过' },
  { id: 'log-1246a', timestamp: t(368), level: 'process', message: '案例#1246 RAG检索子树 (3/5)' },
  { id: 'log-1245b', timestamp: t(501), level: 'warning', message: '案例#1245 局部重试 第2次' },
  { id: 'log-1245a', timestamp: t(523), level: 'success', message: '案例#1245 生成完成  耗时 29.1s' },
  { id: 'log-1244',  timestamp: t(801), level: 'success', message: '案例#1244 生成完成  耗时 14.8s' },
  { id: 'log-1243b', timestamp: t(950), level: 'info',    message: '案例#1243 LLM抽取完成  节点数 47' },
  { id: 'log-1243a', timestamp: t(1200), level: 'process', message: '案例#1243 骨架生成中...' },
  { id: 'log-1242',  timestamp: t(1450), level: 'success', message: '案例#1242 生成完成  耗时 21.4s' },
  { id: 'log-1241b', timestamp: t(1680), level: 'warning', message: '案例#1241 局部重试 第1次 (校验失败)' },
  { id: 'log-1241a', timestamp: t(1900), level: 'success', message: '案例#1241 生成完成  耗时 33.7s' },
  { id: 'log-1240',  timestamp: t(2200), level: 'info',    message: '案例#1240 专家评审通过' },
]

// Templates for generating new mock log entries
export const logTemplates: Array<{ level: LogLevel; template: (id: number) => string }> = [
  { level: 'process', template: (id) => `案例#${id} LLM抽取中...` },
  { level: 'info',    template: (id) => `案例#${id} 骨架协议通过  节点数 ${Math.floor(Math.random() * 20) + 35}` },
  { level: 'process', template: (id) => `案例#${id} RAG检索子树 (${Math.floor(Math.random() * 4) + 1}/5)` },
  { level: 'success', template: (id) => `案例#${id} 生成完成  耗时 ${(Math.random() * 18 + 12).toFixed(1)}s` },
  { level: 'warning', template: (id) => `案例#${id} 局部重试 第${Math.floor(Math.random() * 2) + 1}次` },
]
