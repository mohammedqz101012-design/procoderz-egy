import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Badge, Button, Card, CardBody, CardHeader } from '../components/ui/Card'
import { CUSTOMERS, FLEET, SUPPLIERS } from '../lib/mockData'

type Tab = 'customers' | 'suppliers' | 'fleet'

const tabs: { id: Tab; label: string }[] = [
  { id: 'customers', label: 'العملاء' },
  { id: 'suppliers', label: 'الموردين والخطوط الملاحية' },
  { id: 'fleet', label: 'الأسطول والسائقين' },
]

export default function MasterDataPage() {
  const [activeTab, setActiveTab] = useState<Tab>('customers')

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">البيانات الرئيسية</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            إدارة العملاء، الموردين، والأسطول
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4" />
          إضافة سجل
        </Button>
      </div>

      <div className="flex gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-brand-700 shadow-sm dark:bg-slate-700 dark:text-brand-300'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'customers' && (
        <Card>
          <CardHeader>
            <h2 className="font-semibold">العملاء ({CUSTOMERS.length})</h2>
          </CardHeader>
          <CardBody className="overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50">
                  <th className="px-4 py-3 text-right font-medium">الاسم</th>
                  <th className="px-4 py-3 text-right font-medium">جهة الاتصال</th>
                  <th className="px-4 py-3 text-right font-medium">الهاتف</th>
                  <th className="px-4 py-3 text-right font-medium">المدينة</th>
                  <th className="px-4 py-3 text-right font-medium">الرصيد</th>
                  <th className="px-4 py-3 text-right font-medium">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {CUSTOMERS.map((c) => (
                  <tr key={c.id} className="border-b dark:border-slate-700/50">
                    <td className="px-4 py-3 font-medium">{c.name}</td>
                    <td className="px-4 py-3">{c.contact}</td>
                    <td className="px-4 py-3 font-mono">{c.phone}</td>
                    <td className="px-4 py-3">{c.city}</td>
                    <td className="px-4 py-3">{c.balance.toLocaleString('ar-EG')} ج.م</td>
                    <td className="px-4 py-3">
                      <Badge variant={c.status === 'نشط' ? 'success' : 'danger'}>{c.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardBody>
        </Card>
      )}

      {activeTab === 'suppliers' && (
        <Card>
          <CardHeader>
            <h2 className="font-semibold">الموردين والخطوط الملاحية ({SUPPLIERS.length})</h2>
          </CardHeader>
          <CardBody className="overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50">
                  <th className="px-4 py-3 text-right font-medium">الاسم</th>
                  <th className="px-4 py-3 text-right font-medium">النوع</th>
                  <th className="px-4 py-3 text-right font-medium">جهة الاتصال</th>
                  <th className="px-4 py-3 text-right font-medium">الهاتف</th>
                  <th className="px-4 py-3 text-right font-medium">التقييم</th>
                </tr>
              </thead>
              <tbody>
                {SUPPLIERS.map((s) => (
                  <tr key={s.id} className="border-b dark:border-slate-700/50">
                    <td className="px-4 py-3 font-medium">{s.name}</td>
                    <td className="px-4 py-3">
                      <Badge variant="info">{s.type}</Badge>
                    </td>
                    <td className="px-4 py-3">{s.contact}</td>
                    <td className="px-4 py-3 font-mono">{s.phone}</td>
                    <td className="px-4 py-3">⭐ {s.rating}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardBody>
        </Card>
      )}

      {activeTab === 'fleet' && (
        <Card>
          <CardHeader>
            <h2 className="font-semibold">الأسطول والسائقين ({FLEET.length})</h2>
          </CardHeader>
          <CardBody className="overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50">
                  <th className="px-4 py-3 text-right font-medium">رقم اللوحة</th>
                  <th className="px-4 py-3 text-right font-medium">النوع</th>
                  <th className="px-4 py-3 text-right font-medium">السائق</th>
                  <th className="px-4 py-3 text-right font-medium">الحمولة</th>
                  <th className="px-4 py-3 text-right font-medium">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {FLEET.map((v) => (
                  <tr key={v.id} className="border-b dark:border-slate-700/50">
                    <td className="px-4 py-3 font-mono font-medium">{v.plateNumber}</td>
                    <td className="px-4 py-3">{v.type}</td>
                    <td className="px-4 py-3">{v.driver}</td>
                    <td className="px-4 py-3">{v.capacity}</td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={
                          v.status === 'متاح'
                            ? 'success'
                            : v.status === 'في مهمة'
                              ? 'info'
                              : 'warning'
                        }
                      >
                        {v.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardBody>
        </Card>
      )}
    </div>
  )
}
