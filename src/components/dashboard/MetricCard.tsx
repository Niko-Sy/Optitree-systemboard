import { motion } from 'framer-motion'
import { type LucideIcon } from 'lucide-react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  Tooltip,
} from 'recharts'
import { useCountUp } from '../../hooks/useCountUp'
import { clsx } from 'clsx'

interface MetricCardProps {
  title: string
  value: number
  unit?: string
  decimals?: number
  icon: LucideIcon
  iconColor: string
  iconBg: string
  trend: 'up' | 'down' | 'neutral'
  trendValue: string
  trendLabel?: string
  sparklineData: number[]
  sparklineColor: string
  delay?: number
}

export function MetricCard({
  title,
  value,
  unit = '',
  decimals = 0,
  icon: Icon,
  iconColor,
  iconBg,
  trend,
  trendValue,
  trendLabel = '较上周',
  sparklineData,
  sparklineColor,
  delay = 0,
}: MetricCardProps) {
  const displayValue = useCountUp(value, 1400, decimals)

  const sparkData = sparklineData.map((v, i) => ({ i, v }))

  const trendColor =
    trend === 'up' ? 'text-emerald-400' :
    trend === 'down' ? 'text-red-400' :
    'text-slate-400'

  const trendIcon =
    trend === 'up' ? '↑' :
    trend === 'down' ? '↓' :
    '→'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      whileHover={{ scale: 1.02, y: -2 }}
      className={clsx(
        'relative p-5 rounded-2xl border border-white/[0.07] bg-white/[0.03]',
        'backdrop-blur-sm cursor-default overflow-hidden',
        'transition-shadow duration-300 hover:shadow-xl hover:shadow-black/20',
        'group'
      )}
    >
      {/* Gradient glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
        style={{ background: `radial-gradient(ellipse at top left, ${sparklineColor}08, transparent 60%)` }}
      />

      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">{title}</p>
          <div className="flex items-end gap-1.5">
            <span className="text-3xl font-bold text-slate-100 tabular-nums leading-none">
              {displayValue}
            </span>
            {unit && (
              <span className="text-sm text-slate-400 mb-0.5 font-medium">{unit}</span>
            )}
          </div>
        </div>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg} flex-shrink-0`}>
          <Icon size={20} className={iconColor} />
        </div>
      </div>

      {/* Sparkline */}
      <div className="h-12 -mx-1 mb-3">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={sparkData}>
            <Line
              type="monotone"
              dataKey="v"
              stroke={sparklineColor}
              strokeWidth={1.5}
              dot={false}
              animationDuration={1800}
              animationEasing="ease-out"
            />
            <Tooltip
              contentStyle={{ display: 'none' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Trend */}
      <div className="flex items-center gap-1.5 text-xs">
        <span className={`font-semibold ${trendColor}`}>
          {trendIcon} {trendValue}
        </span>
        <span className="text-slate-600">{trendLabel}</span>
      </div>
    </motion.div>
  )
}
