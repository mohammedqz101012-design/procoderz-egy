import { NavLink } from 'react-router-dom'
import { X } from 'lucide-react'
import {
  Bot,
  Database,
  FileText,
  LayoutDashboard,
  Truck,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { NAV_ITEMS } from '../../lib/navigation'

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  Bot,
  FileText,
  Truck,
  Wallet,
  Database,
}

interface MobileSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={onClose} />
      <aside className="fixed inset-y-0 right-0 z-50 w-72 border-l border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900 lg:hidden">
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-700">
          <div>
            <h1 className="font-bold text-brand-600 dark:text-brand-400">PRO CODERZ EGY</h1>
            <p className="text-xs text-slate-500">نظام اللوجستيات</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="space-y-1 p-3">
          {NAV_ITEMS.map((item) => {
            const Icon = iconMap[item.icon] ?? LayoutDashboard
            return (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
                      : 'text-slate-600 dark:text-slate-300'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </NavLink>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
