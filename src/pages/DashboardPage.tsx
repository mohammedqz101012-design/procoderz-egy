import { Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { NAV_ITEMS } from '../lib/navigation'

export default function DashboardPage() {
  return (
    <div className="-m-4 flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center px-6 lg:-m-6">
      <div className="relative flex max-w-3xl flex-col items-center text-center">
        <div className="absolute -top-20 h-40 w-40 rounded-full bg-royal-100/60 blur-3xl dark:bg-royal-900/20" />
        <div className="absolute -bottom-16 h-32 w-32 rounded-full bg-brand-100/50 blur-3xl dark:bg-brand-900/20" />

        <div className="relative mb-6 flex items-center gap-2 rounded-full border border-royal-200/80 bg-white/80 px-4 py-1.5 text-xs font-medium text-royal-700 shadow-card backdrop-blur dark:border-royal-800 dark:bg-slate-800/80 dark:text-royal-300">
          <Sparkles className="h-3.5 w-3.5" />
          نظام لوجستيات مؤسسي
        </div>

        <h1 className="relative text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="text-gradient-royal">PRO CODERZ</span>
          <br />
          <span className="mt-1 inline-block bg-gradient-to-l from-royal-600 to-brand-600 bg-clip-text text-transparent dark:from-royal-400 dark:to-brand-400">
            EGY
          </span>
        </h1>

        <p className="relative mt-6 max-w-md text-base leading-relaxed text-slate-500 dark:text-slate-400 sm:text-lg">
          منصة متكاملة لإدارة الشحنات، أوامر النقل، والعمليات المالية
        </p>

        <div className="relative mt-10 h-px w-24 bg-gradient-to-l from-transparent via-royal-300 to-transparent dark:via-royal-600" />

        <nav className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
          {NAV_ITEMS.filter((item) => item.id !== 'dashboard').map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className="rounded-full border border-surface-border bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-card transition-all hover:border-royal-200 hover:text-royal-700 hover:shadow-card-hover dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-royal-700 dark:hover:text-royal-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
