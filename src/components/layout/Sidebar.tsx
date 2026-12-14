import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  GitBranch,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  Activity,
  Database,
  Bell,
} from 'lucide-react'
import { clsx } from 'clsx'

interface NavItem {
  icon: React.ElementType
  label: string
  active?: boolean
  badge?: number
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: '系统看板', active: true },
  { icon: GitBranch,       label: '故障树管理' },
  { icon: FileText,        label: '案例记录' },
  { icon: Activity,        label: '性能监控' },
  { icon: Database,        label: '知识库' },
  { icon: Bell,            label: '告警中心', badge: 2 },
]

const bottomItems: NavItem[] = [
  { icon: Settings, label: '系统设置' },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 220 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="relative flex flex-col h-full bg-[#0d0f17] border-r border-white/[0.06] flex-shrink-0 overflow-hidden"
    >
      {/* Logo area */}
      <div className="flex items-center h-16 px-4 border-b border-white/[0.06] flex-shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-600/30">
            <GitBranch size={16} className="text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <p className="text-sm font-semibold text-slate-100 whitespace-nowrap">OptiTree</p>
                <p className="text-[10px] text-slate-500 whitespace-nowrap">系统监控平台</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto overflow-x-hidden">
        {navItems.map((item) => (
          <SidebarItem key={item.label} item={item} collapsed={collapsed} />
        ))}
      </nav>

      {/* Bottom */}
      <div className="py-4 px-2 border-t border-white/[0.06] space-y-0.5">
        {bottomItems.map((item) => (
          <SidebarItem key={item.label} item={item} collapsed={collapsed} />
        ))}

        {/* System health mini rings */}
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-3 mx-1 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
            >
              <p className="text-[10px] text-slate-500 mb-2 font-medium uppercase tracking-wider">系统健康</p>
              <div className="space-y-2">
                <HealthBar label="CPU" value={34} color="#6366f1" />
                <HealthBar label="内存" value={61} color="#22c55e" />
                <HealthBar label="可用性" value={99.8} color="#0ea5e9" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute top-[18px] -right-3 z-10 w-6 h-6 rounded-full bg-[#1e2130] border border-white/[0.1] flex items-center justify-center text-slate-400 hover:text-slate-200 hover:border-indigo-500/50 transition-all duration-200 shadow-lg"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </motion.aside>
  )
}

function SidebarItem({ item, collapsed }: { item: NavItem; collapsed: boolean }) {
  return (
    <button
      className={clsx(
        'w-full flex items-center gap-3 px-2.5 py-2.5 rounded-lg text-sm transition-all duration-200 group relative',
        item.active
          ? 'bg-indigo-600/20 text-indigo-300 shadow-sm'
          : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
      )}
    >
      <div className="flex-shrink-0 relative">
        <item.icon
          size={18}
          className={clsx(
            'transition-colors duration-200',
            item.active ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'
          )}
        />
        {item.active && (
          <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-indigo-500 rounded-r" />
        )}
        {item.badge && (
          <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-red-500 text-white text-[8px] flex items-center justify-center font-bold">
            {item.badge}
          </span>
        )}
      </div>
      <AnimatePresence>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.15 }}
            className="whitespace-nowrap font-medium text-sm overflow-hidden"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}

function HealthBar({ label, value, color }: { label: string; value: number; color: string }) {
  const pct = Math.min(value, 100)
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] text-slate-500 w-8">{label}</span>
      <div className="flex-1 h-1 rounded-full bg-white/[0.06] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
      <span className="text-[10px] text-slate-400 w-8 text-right">{value}%</span>
    </div>
  )
}
