import { motion } from 'framer-motion'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts'
import type { LatencyBucket } from '../../mock/charts'
import { Timer } from 'lucide-react'

interface PerformanceChartProps {
  data: LatencyBucket[]
}

export function PerformanceChart({ data }: PerformanceChartProps) {
  const total = data.reduce((s, d) => s + d.count, 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
      className="p-5 rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Timer size={15} className="text-amber-400" />
          <div>
            <h3 className="text-sm font-semibold text-slate-200">生成耗时分布</h3>
            <p className="text-[11px] text-slate-500">共 {total} 个案例</p>
          </div>
        </div>
        {/* Legend pills */}
        <div className="flex items-center gap-2">
          {data.map((d) => (
            <div key={d.bucket} className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full" style={{ background: d.fill }} />
              <span className="text-[10px] text-slate-500">{d.bucket}</span>
            </div>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} barSize={36}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="bucket"
            tick={{ fill: '#475569', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#475569', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={28}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null
              const d = payload[0].payload as LatencyBucket
              return (
                <div className="px-3 py-2.5 rounded-xl bg-[#1a1d2e] border border-white/[0.12] shadow-xl text-xs">
                  <p className="text-slate-400 mb-1">{d.bucket}</p>
                  <p className="text-white font-semibold">{d.count} 例</p>
                  <p className="text-slate-500">{((d.count / total) * 100).toFixed(1)}%</p>
                </div>
              )
            }}
          />
          <Bar dataKey="count" radius={[6, 6, 0, 0]} animationDuration={1200} animationEasing="ease-out">
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.fill} fillOpacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Percentage summary row */}
      <div className="mt-3 flex gap-2">
        {data.map((d) => (
          <div key={d.bucket} className="flex-1 rounded-lg p-2 bg-white/[0.03] text-center">
            <p className="text-xs font-bold text-slate-200">{((d.count / total) * 100).toFixed(0)}%</p>
            <p className="text-[10px] text-slate-600 mt-0.5">{d.bucket}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
