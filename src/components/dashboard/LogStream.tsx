import { useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, AlertTriangle, Loader2, Info, Terminal } from 'lucide-react'
import type { LogEntry, LogLevel } from '../../mock/logs'

interface LogStreamProps {
  logs: LogEntry[]
  hasWarning?: boolean
}

const levelConfig: Record<LogLevel, {
  icon: React.ElementType
  iconClass: string
  textClass: string
  borderClass: string
  bgClass: string
}> = {
  success: {
    icon: CheckCircle2,
    iconClass: 'text-emerald-400',
    textClass: 'text-slate-200',
    borderClass: 'border-emerald-500/20',
    bgClass: 'bg-emerald-500/5',
  },
  warning: {
    icon: AlertTriangle,
    iconClass: 'text-amber-400',
    textClass: 'text-amber-200',
    borderClass: 'border-amber-500/20',
    bgClass: 'bg-amber-500/5',
  },
  process: {
    icon: Loader2,
    iconClass: 'text-indigo-400 animate-spin',
    textClass: 'text-slate-300',
    borderClass: 'border-indigo-500/10',
    bgClass: 'bg-transparent',
  },
  info: {
    icon: Info,
    iconClass: 'text-sky-400',
    textClass: 'text-slate-300',
    borderClass: 'border-sky-500/10',
    bgClass: 'bg-transparent',
  },
}

export function LogStream({ logs, hasWarning = false }: LogStreamProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll when new log entries arrive — only if user is near the top
  useEffect(() => {
    const el = scrollRef.current
    if (el && el.scrollTop < 40) {
      el.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [logs])

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
      className="flex flex-col rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/[0.06] flex-shrink-0">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-slate-500" />
          <h3 className="text-sm font-semibold text-slate-200">实时日志流</h3>
          <span className="flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
          </span>
        </div>
        <span className="text-[10px] text-slate-600 font-mono">{logs.length} 条</span>
      </div>

      {/* Warning banner */}
      <AnimatePresence>
        {hasWarning && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500/10 border-b border-amber-500/20"
          >
            <AlertTriangle size={12} className="text-amber-400 flex-shrink-0" />
            <span className="text-[11px] text-amber-300">检测到重试事件，容错机制已介入</span>
            <span className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Log entries */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-3 space-y-1.5 min-h-0" style={{ maxHeight: 400 }}>
        <AnimatePresence initial={false} mode="popLayout">
          {logs.map((log) => (
            <LogRow key={log.id} log={log} />
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

function LogRow({ log }: { log: LogEntry }) {
  const cfg = levelConfig[log.level]
  const Icon = cfg.icon

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`flex items-start gap-2.5 px-2.5 py-2 rounded-lg border ${cfg.borderClass} ${cfg.bgClass} group`}
    >
      <Icon size={13} className={`${cfg.iconClass} flex-shrink-0 mt-0.5`} />
      <div className="flex-1 min-w-0">
        <span className="font-mono text-[10px] text-slate-600 mr-2">[{log.timestamp}]</span>
        <span className={`text-[11px] ${cfg.textClass}`}>{log.message}</span>
      </div>
    </motion.div>
  )
}
