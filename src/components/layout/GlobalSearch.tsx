import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { searchNavItems } from '../../lib/navigation'
import type { NavItem } from '../../types'

export function GlobalSearch() {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [results, setResults] = useState<NavItem[]>([])
  const navigate = useNavigate()
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setResults(searchNavItems(query))
    setIsOpen(query.length > 0)
  }, [query])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (item: NavItem) => {
    navigate(item.path)
    setQuery('')
    setIsOpen(false)
  }

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query && setIsOpen(true)}
          placeholder="ابحث عن أي شاشة... (أوامر النقل، المالية، العملاء)"
          className="w-full rounded-lg border border-surface-border bg-surface-muted py-2 pr-10 pl-9 text-sm text-slate-800 placeholder:text-slate-400 focus:border-royal-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-200 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-brand-500 dark:focus:ring-brand-500/20 dark:focus:bg-slate-800"
        />
        {query && (
          <button
            onClick={() => {
              setQuery('')
              setIsOpen(false)
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="absolute top-full z-50 mt-1 w-full overflow-hidden rounded-lg border border-surface-border bg-white shadow-card-hover dark:border-slate-600 dark:bg-slate-800">
          {results.length > 0 ? (
            <ul className="py-1">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleSelect(item)}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-right text-sm text-slate-700 hover:bg-royal-50 hover:text-royal-700 dark:text-slate-200 dark:hover:bg-slate-700/50"
                  >
                    <span className="font-medium">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">لا توجد نتائج</p>
          )}
        </div>
      )}
    </div>
  )
}
