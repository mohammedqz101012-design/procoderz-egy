export type PageId =
  | 'dashboard'
  | 'ai-assistant'
  | 'files-quotes'
  | 'transport-orders'
  | 'finance'
  | 'master-data'

export interface NavItem {
  id: PageId
  label: string
  path: string
  keywords: string[]
  icon: string
}

export interface ShipmentRecord {
  id: string
  fileNumber: string
  client: string
  origin: string
  destination: string
  cargoType: string
  weight: string
  quoteAmount: number
  status: 'مسودة' | 'معتمد' | 'قيد التفاوض' | 'مرفوض'
  date: string
}

export interface TransportOrder {
  id: string
  orderNumber: string
  client: string
  route: string
  driver: string
  vehicle: string
  status: 'مجدول' | 'في الطريق' | 'تم التسليم' | 'متأخر'
  eta: string
  progress: number
}

export interface FinanceTransaction {
  id: string
  type: 'قبض نقدي' | 'سند صرف' | 'تسوية سائق'
  reference: string
  party: string
  amount: number
  date: string
  status: 'مكتمل' | 'معلق' | 'ملغي'
}

export interface Customer {
  id: string
  name: string
  contact: string
  phone: string
  city: string
  balance: number
  status: 'نشط' | 'موقوف'
}

export interface Supplier {
  id: string
  name: string
  type: string
  contact: string
  phone: string
  rating: number
}

export interface FleetVehicle {
  id: string
  plateNumber: string
  type: string
  driver: string
  capacity: string
  status: 'متاح' | 'في مهمة' | 'صيانة'
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface DashboardMetric {
  label: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
  icon: string
}
