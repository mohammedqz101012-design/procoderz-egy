import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? ''

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

export async function sendAiMessage(message: string): Promise<string> {
  if (isSupabaseConfigured && supabase) {
    // Placeholder for Supabase Edge Function / AI integration
    const { data, error } = await supabase.functions.invoke('ai-logistics-agent', {
      body: { message },
    })
    if (error) throw error
    return (data as { reply?: string })?.reply ?? 'تم استلام طلبك.'
  }

  await new Promise((resolve) => setTimeout(resolve, 800))

  const responses: Record<string, string> = {
    default:
      'أنا المساعد الذكي لـ PRO CODERZ EGY. يمكنني مساعدتك في تتبع الشحنات، أوامر النقل، والتقارير المالية. كيف يمكنني مساعدتك؟',
    shipments:
      'لديك حالياً 47 ملف شحن نشط، 12 منها في انتظار الموافقة على عروض الأسعار. آخر ملف: SH-2026-0847 لشركة النيل للتجارة.',
    transport:
      'يوجد 8 أوامر نقل نشطة: 3 في الطريق، 2 مجدولة، 2 تم التسليم، و1 متأخر (TN-4521 - السائق أحمد حسن).',
    finance:
      'إجمالي القبض النقدي هذا الشهر: 1,245,000 ج.م | المصروفات: 387,500 ج.م | 5 تسويات سائق معلقة.',
  }

  if (message.includes('شحن') || message.includes('ملف')) return responses.shipments
  if (message.includes('نقل') || message.includes('سائق')) return responses.transport
  if (message.includes('مال') || message.includes('قبض') || message.includes('صرف'))
    return responses.finance
  return responses.default
}
