import { MapPin, Plus, Truck, User } from 'lucide-react'
import { Badge, Button, Card, CardBody, CardHeader } from '../components/ui/Card'
import { TRANSPORT_ORDERS } from '../lib/mockData'
import type { TransportOrder } from '../types'

const statusVariant: Record<TransportOrder['status'], 'success' | 'warning' | 'danger' | 'info'> = {
  'في الطريق': 'info',
  مجدول: 'warning',
  'تم التسليم': 'success',
  متأخر: 'danger',
}

const statusColor: Record<TransportOrder['status'], string> = {
  'في الطريق': 'bg-brand-500',
  مجدول: 'bg-amber-500',
  'تم التسليم': 'bg-emerald-500',
  متأخر: 'bg-red-500',
}

export default function TransportOrdersPage() {
  const stats = {
    active: TRANSPORT_ORDERS.filter((o) => o.status === 'في الطريق').length,
    scheduled: TRANSPORT_ORDERS.filter((o) => o.status === 'مجدول').length,
    delivered: TRANSPORT_ORDERS.filter((o) => o.status === 'تم التسليم').length,
    delayed: TRANSPORT_ORDERS.filter((o) => o.status === 'متأخر').length,
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">مركز أوامر النقل</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            تتبع وتوزيع أوامر النقل والسائقين
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4" />
          أمر نقل جديد
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'في الطريق', value: stats.active, color: 'text-brand-600' },
          { label: 'مجدول', value: stats.scheduled, color: 'text-amber-600' },
          { label: 'تم التسليم', value: stats.delivered, color: 'text-emerald-600' },
          { label: 'متأخر', value: stats.delayed, color: 'text-red-600' },
        ].map((s) => (
          <Card key={s.label}>
            <CardBody className="text-center">
              <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{s.label}</p>
            </CardBody>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {TRANSPORT_ORDERS.map((order) => (
          <Card key={order.id} className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between">
              <span className="font-mono font-bold text-brand-600 dark:text-brand-400">
                {order.orderNumber}
              </span>
              <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
            </CardHeader>
            <CardBody className="space-y-4">
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{order.client}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5" />
                  {order.route}
                </p>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                  <User className="h-4 w-4" />
                  {order.driver}
                </span>
                <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                  <Truck className="h-4 w-4" />
                  {order.vehicle}
                </span>
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs text-slate-500">
                  <span>التقدم</span>
                  <span>{order.status === 'تم التسليم' ? 'مكتمل' : `ETA: ${order.eta}`}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                  <div
                    className={`h-full rounded-full transition-all ${statusColor[order.status]}`}
                    style={{ width: `${order.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="secondary" size="sm" className="flex-1">
                  تتبع
                </Button>
                <Button variant="ghost" size="sm" className="flex-1">
                  تفاصيل
                </Button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  )
}
