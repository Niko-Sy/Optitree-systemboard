import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  GitBranch,
  Timer,
  Zap,
  ShieldCheck,
} from 'lucide-react'

import { SystemStatusBar } from '../components/dashboard/SystemStatusBar'
import { MetricCard } from '../components/dashboard/MetricCard'
import { DailyTrendChart, AccuracyTrendChart } from '../components/dashboard/TrendChart'
import { PerformanceChart } from '../components/dashboard/PerformanceChart'
import { PieStageChart } from '../components/dashboard/PieStageChart'
import { LogStream } from '../components/dashboard/LogStream'

import {
  getDashboardStats,
  getDailyTrend,
  getAccuracyTrend,
  getLatencyDistribution,
  getStageBreakdown,
  getRecentLogs,
} from '../api/dashboard'

import type { DashboardStats } from '../mock/stats'
import type { DailyTrend, AccuracyTrend, LatencyBucket, StageBreakdown } from '../mock/charts'
import type { LogEntry } from '../mock/logs'

import { useLiveLog } from '../hooks/useLiveLog'
import { mockDailyTrendRanges } from '../mock/charts'

export function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [dailyTrend30D, setDailyTrend30D] = useState<DailyTrend[]>([])
  const [accuracyTrend, setAccuracyTrend] = useState<AccuracyTrend[]>([])
  const [latency, setLatency] = useState<LatencyBucket[]>([])
  const [stages, setStages] = useState<StageBreakdown[]>([])
  const [initialLogs, setInitialLogs] = useState<LogEntry[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    Promise.all([
      getDashboardStats(),
      getDailyTrend('30D'),
      getAccuracyTrend(),
      getLatencyDistribution(),
      getStageBreakdown(),
      getRecentLogs(),
    ]).then(([s, dt, at, laten, stg, logs]) => {
      setStats(s)
      setDailyTrend30D(dt)
      setAccuracyTrend(at)
      setLatency(laten)
      setStages(stg)
      setInitialLogs(logs)
      setLoaded(true)
    })
  }, [])

  const liveLogs = useLiveLog(initialLogs, loaded)
  const hasWarning = liveLogs.some((l) => l.level === 'warning')

  if (!loaded || !stats) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-slate-500 text-sm">加载看板数据...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="flex-1 overflow-y-auto p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {/* Page title */}
        <div className="mb-5">
          <h1 className="text-xl font-bold text-slate-100">系统运行看板</h1>
          <p className="text-xs text-slate-500 mt-0.5">故障树自动生成系统 · 实时监控</p>
        </div>

        {/* Status bar */}
        <SystemStatusBar
          status={stats.systemStatus}
          uptimeDays={stats.uptimeDays}
          lastUpdated={stats.lastUpdated}
        />

        {/* Metric cards row */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          <MetricCard
            title="累计处理案例"
            value={stats.totalCases}
            unit="例"
            icon={GitBranch}
            iconColor="text-indigo-400"
            iconBg="bg-indigo-500/10"
            trend="up"
            trendValue="+12.4%"
            sparklineData={stats.sparklines.totalCases}
            sparklineColor="#6366f1"
            delay={0}
          />
          <MetricCard
            title="平均生成耗时"
            value={stats.avgLatency}
            unit="秒"
            decimals={1}
            icon={Timer}
            iconColor="text-amber-400"
            iconBg="bg-amber-500/10"
            trend="down"
            trendValue="-2.1s"
            trendLabel="较上月"
            sparklineData={stats.sparklines.avgLatency}
            sparklineColor="#f59e0b"
            delay={0.08}
          />
          <MetricCard
            title="今日调用次数"
            value={stats.todayCalls}
            unit="次"
            icon={Zap}
            iconColor="text-sky-400"
            iconBg="bg-sky-500/10"
            trend="up"
            trendValue="+8"
            trendLabel="较昨日"
            sparklineData={stats.sparklines.todayCalls}
            sparklineColor="#0ea5e9"
            delay={0.16}
          />
          <MetricCard
            title="综合通过率"
            value={stats.passRate}
            unit="%"
            decimals={1}
            icon={ShieldCheck}
            iconColor="text-emerald-400"
            iconBg="bg-emerald-500/10"
            trend="up"
            trendValue="+0.8%"
            sparklineData={stats.sparklines.passRate}
            sparklineColor="#22c55e"
            delay={0.24}
          />
        </div>

        {/* Main content: left charts + right panel */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          {/* Left: charts column */}
          <div className="xl:col-span-2 flex flex-col gap-4">
            <DailyTrendChart
              data7D={mockDailyTrendRanges['7D']}
              data30D={dailyTrend30D}
            />
            <AccuracyTrendChart data={accuracyTrend} />
            <PerformanceChart data={latency} />
          </div>

          {/* Right: pie + log stream */}
          <div className="flex flex-col gap-4">
            <PieStageChart data={stages} />
            <LogStream logs={liveLogs} hasWarning={hasWarning} />
          </div>
        </div>
      </motion.div>
    </main>
  )
}
