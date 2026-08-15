import type { NavItem } from '../types'

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'dashboard',
    label: 'الرئيسية',
    path: '/',
    keywords: ['رئيسية', 'لوحة', 'dashboard', 'home'],
    icon: 'LayoutDashboard',
  },
  {
    id: 'ai-assistant',
    label: 'المساعد الذكي',
    path: '/ai-assistant',
    keywords: ['مساعد', 'ذكي', 'ai', 'chat', 'ذكاء'],
    icon: 'Bot',
  },
  {
    id: 'files-quotes',
    label: 'إدارة الملفات وعروض الأسعار',
    path: '/files-quotes',
    keywords: ['ملفات', 'عروض', 'أسعار', 'شحن', 'quotes'],
    icon: 'FileText',
  },
  {
    id: 'transport-orders',
    label: 'مركز أوامر النقل',
    path: '/transport-orders',
    keywords: ['نقل', 'أوامر', 'dispatch', 'transport', 'توزيع'],
    icon: 'Truck',
  },
  {
    id: 'finance',
    label: 'المالية والعهد',
    path: '/finance',
    keywords: ['مالية', 'عهد', 'قبض', 'صرف', 'finance', 'محاسبة'],
    icon: 'Wallet',
  },
  {
    id: 'master-data',
    label: 'البيانات الرئيسية',
    path: '/master-data',
    keywords: ['عملاء', 'موردين', 'أسطول', 'سائقين', 'crm', 'بيانات'],
    icon: 'Database',
  },
]

export function searchNavItems(query: string): NavItem[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return NAV_ITEMS.filter(
    (item) =>
      item.label.toLowerCase().includes(q) ||
      item.keywords.some((k) => k.toLowerCase().includes(q))
  )
}

export const TECH_STACK = [
  { name: 'React 19', category: 'Frontend' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Tailwind CSS', category: 'Styling' },
  { name: 'Vite 6', category: 'Build Tool' },
  { name: 'React Router 7', category: 'Routing' },
  { name: 'Lucide React', category: 'Icons' },
  { name: 'Supabase Client', category: 'Backend / AI' },
]
