import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Activity, Clock, RefreshCw, Wifi } from 'lucide-react'

interface SystemStatusBarProps {
  status: 'running' | 'degraded' | 'error'
  uptimeDays: number
  lastUpdated: string
}

export function SystemStatusBar({ status, uptimeDays, lastUpdated }: SystemStatusBarProps) {
  const [lastUpdatedLabel, setLastUpdatedLabel] = useState('刚刚')
  const [refreshing, setRefreshing] = useState(false)
  const [tick, setTick] = useState(0)

  // Update "last updated" relative time
  useEffect(() => {
    const updateLabel = () => {
      const diff = Math.floor((Date.now() - new Date(lastUpdated).getTime()) / 1000)
      if (diff < 10) setLastUpdatedLabel('刚刚')
      else if (diff < 60) setLastUpdatedLabel(`${diff} 秒前`)
      else if (diff < 3600) setLastUpdatedLabel(`${Math.floor(diff / 60)} 分钟前`)
      else setLastUpdatedLabel(`${Math.floor(diff / 3600)} 小时前`)
    }
    updateLabel()
    const id = setInterval(updateLabel, 5000)
    return () => clearInterval(id)
  }, [lastUpdated])

  // Pulse tick for the status dot
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2000)
    return () => clearInterval(id)
  }, [])

  // Simulate data refresh animation every 30s
  useEffect(() => {
    const id = setInterval(() => {
      setRefreshing(true)
      setTimeout(() => setRefreshing(false), 1500)
    }, 30000)
    return () => clearInterval(id)
  }, [])

  const statusConfig = {
    running:  { label: '运行中',   dotColor: 'bg-emerald-400', glowColor: 'shadow-emerald-400/60', textColor: 'text-emerald-400', badgeBg: 'bg-emerald-400/10 border-emerald-400/20' },
    degraded: { label: '性能降级', dotColor: 'bg-yellow-400',  glowColor: 'shadow-yellow-400/60',  textColor: 'text-yellow-400',  badgeBg: 'bg-yellow-400/10 border-yellow-400/20'  },
    error:    { label: '异常',     dotColor: 'bg-red-400',     glowColor: 'shadow-red-400/60',     textColor: 'text-red-400',     badgeBg: 'bg-red-400/10 border-red-400/20'       },
  }[status]

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex items-center justify-between px-5 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.07] backdrop-blur-sm mb-6"
    >
      {/* Left: status */}
      <div className="flex items-center gap-4">
        {/* Animated status badge */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium ${statusConfig.badgeBg} ${statusConfig.textColor}`}>
          <span className="relative flex h-2 w-2">
            <AnimatePresence mode="wait">
              <motion.span
                key={tick}
                className={`absolute inline-flex h-full w-full rounded-full ${statusConfig.dotColor} opacity-75`}
                initial={{ scale: 1, opacity: 0.75 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 1.5 }}
              />
            </AnimatePresence>
            <span className={`relative inline-flex rounded-full h-2 w-2 ${statusConfig.dotColor} shadow-sm ${statusConfig.glowColor}`} />
          </span>
          系统状态：{statusConfig.label}
        </div>

        {/* Uptime */}
        <div className="flex items-center gap-1.5 text-slate-400 text-xs">
          <Clock size={13} className="text-slate-500" />
          <span>运行时长：</span>
          <span className="text-slate-200 font-semibold">{uptimeDays} 天</span>
        </div>

        {/* Requests today indicator */}
        <div className="flex items-center gap-1.5 text-slate-400 text-xs hidden md:flex">
          <Activity size={13} className="text-indigo-400" />
          <span className="text-slate-200 font-semibold">今日 43</span>
          <span>次调用</span>
        </div>
      </div>

      {/* Right: last update + connection */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-slate-500 text-xs">
          <Wifi size={13} className="text-emerald-400" />
          <span className="text-slate-400">实时</span>
        </div>

        <div className="flex items-center gap-1.5 text-slate-500 text-xs">
          <motion.div
            animate={refreshing ? { rotate: 360 } : { rotate: 0 }}
            transition={refreshing ? { duration: 1, ease: 'linear' } : {}}
          >
            <RefreshCw size={12} className={refreshing ? 'text-indigo-400' : 'text-slate-600'} />
          </motion.div>
          <span>最后更新：</span>
          <span className="text-slate-300">{lastUpdatedLabel}</span>
        </div>
      </div>
    </motion.div>
  )
}
