import { TECH_STACK } from '../../lib/navigation'

export function TechStackFooter() {
  return (
    <footer className="border-t border-surface-border bg-white/80 px-4 py-4 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900 lg:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          © 2026 PRO CODERZ EGY — جاهز للتصدير والنشر على Vercel / Netlify
        </p>
        <div className="flex flex-wrap gap-2">
          {TECH_STACK.map((tech) => (
            <span
              key={tech.name}
              className="rounded-md border border-royal-100 bg-royal-50/50 px-2 py-1 text-xs font-medium text-royal-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300"
              title={tech.category}
            >
              {tech.name}
            </span>
          ))}
        </div>
      </div>
    </footer>
  )
}
