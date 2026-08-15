import { Menu } from 'lucide-react'
import { GlobalSearch } from './GlobalSearch'
import { ThemeToggle } from './ThemeToggle'
import { useOnlineUsers } from '../../hooks/useOnlineUsers'

interface TopNavbarProps {
  onMenuClick: () => void
}

export function TopNavbar({ onMenuClick }: TopNavbarProps) {
  const onlineUsers = useOnlineUsers()

  return (
    <header className="sticky top-0 z-40 border-b border-surface-border bg-white/90 backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95">
      <div className="flex h-16 items-center gap-4 px-4 lg:px-6">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label="فتح القائمة"
        >
          <Menu className="h-5 w-5" />
        </button>

        <GlobalSearch />

        <div className="mr-auto flex items-center gap-3">
          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 shadow-sm sm:inline-flex dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            {onlineUsers} مستخدم نشط الآن
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
