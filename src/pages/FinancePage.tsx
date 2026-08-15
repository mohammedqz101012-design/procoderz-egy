import { ArrowDownLeft, ArrowUpRight, Plus, Wallet } from 'lucide-react'
import { Badge, Button, Card, CardBody, CardHeader, MetricCard } from '../components/ui/Card'
import { FINANCE_TRANSACTIONS } from '../lib/mockData'
import type { FinanceTransaction } from '../types'

const typeVariant: Record<FinanceTransaction['type'], 'success' | 'warning' | 'info'> = {
  'قبض نقدي': 'success',
  'سند صرف': 'warning',
  'تسوية سائق': 'info',
}

const statusVariant: Record<FinanceTransaction['status'], 'success' | 'warning' | 'danger'> = {
  مكتمل: 'success',
  معلق: 'warning',
  ملغي: 'danger',
}

export default function FinancePage() {
  const receipts = FINANCE_TRANSACTIONS.filter((t) => t.type === 'قبض نقدي').reduce(
    (s, t) => s + t.amount,
    0
  )
  const expenses = FINANCE_TRANSACTIONS.filter((t) => t.type === 'سند صرف').reduce(
    (s, t) => s + t.amount,
    0
  )
  const pending = FINANCE_TRANSACTIONS.filter((t) => t.status === 'معلق').length

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">المالية والعهد</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            القبض النقدي، سندات الصرف، وتسويات السائقين
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4" />
          معاملة جديدة
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="إجمالي القبض"
          value={`${receipts.toLocaleString('ar-EG')} ج.م`}
          change="+12% عن الشهر الماضي"
          trend="up"
          icon={<ArrowDownLeft className="h-5 w-5" />}
        />
        <MetricCard
          label="إجمالي المصروفات"
          value={`${expenses.toLocaleString('ar-EG')} ج.م`}
          change="-3% عن الشهر الماضي"
          trend="down"
          icon={<ArrowUpRight className="h-5 w-5" />}
        />
        <MetricCard
          label="تسويات معلقة"
          value={pending.toString()}
          change="تحتاج مراجعة"
          trend="neutral"
          icon={<Wallet className="h-5 w-5" />}
        />
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-slate-900 dark:text-white">سجل المعاملات</h2>
        </CardHeader>
        <CardBody className="overflow-x-auto p-0">
          <table className="w-full min-w-[700px] text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50">
                <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-300">النوع</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-300">المرجع</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-300">الطرف</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-300">المبلغ</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-300">التاريخ</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-300">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {FINANCE_TRANSACTIONS.map((tx) => (
                <tr
                  key={tx.id}
                  className="border-b border-slate-50 hover:bg-slate-50/80 dark:border-slate-700/50 dark:hover:bg-slate-800/30"
                >
                  <td className="px-4 py-3">
                    <Badge variant={typeVariant[tx.type]}>{tx.type}</Badge>
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-600 dark:text-slate-400">{tx.reference}</td>
                  <td className="px-4 py-3">{tx.party}</td>
                  <td className="px-4 py-3 font-medium">
                    {tx.amount.toLocaleString('ar-EG')} ج.م
                  </td>
                  <td className="px-4 py-3 text-slate-500">{tx.date}</td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariant[tx.status]}>{tx.status}</Badge>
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
