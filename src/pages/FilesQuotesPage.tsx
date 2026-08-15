import { useMemo, useState } from 'react'
import { Download, Eye, Filter, Plus, Search } from 'lucide-react'
import { Badge, Button, Card, CardBody, CardHeader } from '../components/ui/Card'
import { SHIPMENTS } from '../lib/mockData'
import type { ShipmentRecord } from '../types'

const statusVariant: Record<ShipmentRecord['status'], 'success' | 'warning' | 'danger' | 'info' | 'neutral'> = {
  معتمد: 'success',
  'قيد التفاوض': 'warning',
  مسودة: 'info',
  مرفوض: 'danger',
}

export default function FilesQuotesPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('الكل')

  const filtered = useMemo(() => {
    return SHIPMENTS.filter((s) => {
      const matchSearch =
        !search ||
        s.fileNumber.includes(search) ||
        s.client.includes(search) ||
        s.origin.includes(search) ||
        s.destination.includes(search)
      const matchStatus = statusFilter === 'الكل' || s.status === statusFilter
      return matchSearch && matchStatus
    })
  }, [search, statusFilter])

  const statuses = ['الكل', 'مسودة', 'معتمد', 'قيد التفاوض', 'مرفوض']

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            إدارة الملفات وعروض الأسعار
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {filtered.length} ملف — إدارة شحنات وعروض الأسعار
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4" />
          ملف جديد
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-xs flex-1">
              <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="بحث برقم الملف أو العميل..."
                className="w-full rounded-lg border border-slate-200 py-2 pr-10 pl-3 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-slate-400" />
              {statuses.map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    statusFilter === s
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardBody className="overflow-x-auto p-0">
          <table className="w-full min-w-[900px] text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50">
                <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-300">رقم الملف</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-300">العميل</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-300">المسار</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-300">البضاعة</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-300">الوزن</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-300">عرض السعر</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-300">الحالة</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-300">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-slate-50 hover:bg-slate-50/80 dark:border-slate-700/50 dark:hover:bg-slate-800/30"
                >
                  <td className="px-4 py-3 font-mono font-medium text-brand-600 dark:text-brand-400">
                    {row.fileNumber}
                  </td>
                  <td className="px-4 py-3 text-slate-800 dark:text-slate-200">{row.client}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                    {row.origin} ← {row.destination}
                  </td>
                  <td className="px-4 py-3">{row.cargoType}</td>
                  <td className="px-4 py-3">{row.weight}</td>
                  <td className="px-4 py-3 font-medium">
                    {row.quoteAmount.toLocaleString('ar-EG')} ج.م
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariant[row.status]}>{row.status}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardBody>
      </Card>
    </div>
  )
}
