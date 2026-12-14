import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts'
import type { StageBreakdown } from '../../mock/charts'
import { PieChart as PieIcon } from 'lucide-react'

interface PieStageChartProps {
  data: StageBreakdown[]
}

export function PieStageChart({ data }: PieStageChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | undefined>(undefined)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 }}
      className="p-5 rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm"
    >
      <div className="flex items-center gap-2 mb-4">
        <PieIcon size={15} className="text-sky-400" />
        <div>
          <h3 className="text-sm font-semibold text-slate-200">各阶段耗时占比</h3>
          <p className="text-[11px] text-slate-500">分治流程时间分配</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={190}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={52}
            outerRadius={76}
            paddingAngle={3}
            dataKey="value"
            animationBegin={200}
            animationDuration={1200}
            onMouseEnter={(_data: unknown, index: number) => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(undefined)}
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={entry.color}
                stroke={activeIndex === index ? entry.color : 'transparent'}
                strokeWidth={activeIndex === index ? 2 : 0}
                opacity={activeIndex === undefined || activeIndex === index ? 1 : 0.45}
                style={{ cursor: 'pointer', transition: 'opacity 0.2s, stroke-width 0.2s' }}
              />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null
              const d = payload[0].payload as StageBreakdown
              return (
                <div className="px-3 py-2.5 rounded-xl bg-[#1a1d2e] border border-white/[0.12] shadow-xl text-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                    <span className="text-slate-200 font-medium">{d.name}</span>
                  </div>
                  <p className="text-white font-bold text-base">{d.value}%</p>
                </div>
              )
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="space-y-2 mt-1">
        {data.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.08, duration: 0.3 }}
            className="flex items-center justify-between group cursor-default"
            onMouseEnter={() => setActiveIndex(i)}
            onMouseLeave={() => setActiveIndex(undefined)}
          >
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
              <span className="text-xs text-slate-400 group-hover:text-slate-200 transition-colors">{item.name}</span>
            </div>
            <span className="text-xs font-semibold text-slate-300">{item.value}%</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

