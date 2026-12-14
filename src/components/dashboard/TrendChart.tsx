import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'
import type { DailyTrend, AccuracyTrend } from '../../mock/charts'
import { TrendingUp } from 'lucide-react'

type Range = '7D' | '30D'

// ---- Daily Generation Trend ----
interface DailyTrendChartProps {
  data7D: DailyTrend[]
  data30D: DailyTrend[]
}

export function DailyTrendChart({ data7D, data30D }: DailyTrendChartProps) {
  const [range, setRange] = useState<Range>('30D')
  const data = range === '7D' ? data7D : data30D

  return (
    <ChartCard
      title="每日生成数量趋势"
      subtitle={`最近 ${range === '7D' ? '7' : '30'} 天`}
      icon={<TrendingUp size={15} className="text-indigo-400" />}
      controls={
        <RangeToggle value={range} onChange={setRange} />
      }
    >
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="dailyGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fill: '#475569', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            interval={range === '30D' ? 4 : 0}
          />
          <YAxis
            tick={{ fill: '#475569', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={28}
          />
          <Tooltip content={<CustomTooltip unit="例" />} />
          <Line
            type="monotone"
            dataKey="count"
            stroke="#6366f1"
            strokeWidth={2}
            dot={{ r: 3, fill: '#6366f1', strokeWidth: 0 }}
            activeDot={{ r: 5, fill: '#a5b4fc', strokeWidth: 0 }}
            animationDuration={1500}
            animationEasing="ease-out"
            name="生成数量"
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

// ---- Accuracy Trend ----
interface AccuracyTrendChartProps {
  data: AccuracyTrend[]
}

export function AccuracyTrendChart({ data }: AccuracyTrendChartProps) {
  return (
    <ChartCard
      title="生成准确率趋势"
      subtitle="版本迭代对比"
      icon={<span className="text-xs font-bold text-emerald-400">%</span>}
    >
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: '#475569', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[55, 100]}
            tick={{ fill: '#475569', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={30}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip content={<CustomTooltip unit="%" />} />
          <Legend
            wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
            formatter={(value) => (
              <span style={{ color: '#94a3b8', fontSize: 11 }}>{value}</span>
            )}
          />
          <Line
            type="monotone"
            dataKey="structureRate"
            stroke="#6366f1"
            strokeWidth={2}
            dot={{ r: 3, fill: '#6366f1', strokeWidth: 0 }}
            activeDot={{ r: 5 }}
            animationDuration={1500}
            name="结构完整率"
          />
          <Line
            type="monotone"
            dataKey="jsonRate"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={{ r: 3, fill: '#f59e0b', strokeWidth: 0 }}
            activeDot={{ r: 5 }}
            animationDuration={1700}
            name="JSON通过率"
          />
          <Line
            type="monotone"
            dataKey="expertRate"
            stroke="#22c55e"
            strokeWidth={2}
            dot={{ r: 3, fill: '#22c55e', strokeWidth: 0 }}
            activeDot={{ r: 5 }}
            animationDuration={1900}
            name="专家评审率"
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

// ---- Shared primitives ----
function ChartCard({
  title,
  subtitle,
  icon,
  controls,
  children,
}: {
  title: string
  subtitle: string
  icon?: React.ReactNode
  controls?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="p-5 rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {icon}
          <div>
            <h3 className="text-sm font-semibold text-slate-200">{title}</h3>
            <p className="text-[11px] text-slate-500">{subtitle}</p>
          </div>
        </div>
        {controls}
      </div>
      {children}
    </motion.div>
  )
}

function RangeToggle({ value, onChange }: { value: Range; onChange: (v: Range) => void }) {
  return (
    <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-white/[0.05] border border-white/[0.06]">
      {(['7D', '30D'] as Range[]).map((r) => (
        <button
          key={r}
          onClick={() => onChange(r)}
          className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-all duration-200 ${
            value === r
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {r}
        </button>
      ))}
    </div>
  )
}

function CustomTooltip({ active, payload, label, unit }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
  unit?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="px-3 py-2.5 rounded-xl bg-[#1a1d2e] border border-white/[0.12] shadow-xl text-xs">
      <p className="text-slate-400 mb-1.5">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2 mb-0.5">
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: p.color }} />
          <span className="text-slate-300">{p.name}：</span>
          <span className="text-white font-semibold">{p.value}{unit}</span>
        </div>
      ))}
    </div>
  )
}
