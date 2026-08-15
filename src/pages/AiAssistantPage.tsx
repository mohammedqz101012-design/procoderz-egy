import { useRef, useState } from 'react'
import { Bot, Send, Sparkles } from 'lucide-react'
import { Button } from '../components/ui/Card'
import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { AI_PRESET_QUERIES } from '../lib/mockData'
import { sendAiMessage } from '../lib/supabase'
import { isSupabaseConfigured } from '../lib/supabase'
import type { ChatMessage } from '../types'

export default function AiAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '0',
      role: 'assistant',
      content:
        'مرحباً! أنا المساعد الذكي لـ PRO CODERZ EGY. اسألني عن الشحنات، أوامر النقل، أو التقارير المالية.',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)

  const handleSend = async (text: string) => {
    if (!text.trim() || loading) return

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const reply = await sendAiMessage(text.trim())
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: reply,
          timestamp: new Date(),
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'حدث خطأ. تأكد من إعداد Supabase AI API.',
          timestamp: new Date(),
        },
      ])
    } finally {
      setLoading(false)
      setTimeout(() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' }), 100)
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
          <Bot className="h-7 w-7 text-brand-600" />
          المساعد الذكي
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          مساعد لوجستيات ذكي — {isSupabaseConfigured ? 'متصل بـ Supabase' : 'وضع تجريبي (Demo)'}
        </p>
      </div>

      <Card className="flex h-[calc(100vh-280px)] min-h-[400px] flex-col">
        <CardHeader className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-brand-500" />
          <span className="text-sm font-medium text-slate-600 dark:text-slate-300">محادثة تفاعلية</span>
        </CardHeader>

        <CardBody className="flex flex-1 flex-col overflow-hidden p-0">
          <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'rounded-br-md bg-brand-600 text-white'
                      : 'rounded-bl-md bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-100'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-end">
                <div className="rounded-2xl rounded-bl-md bg-slate-100 px-4 py-3 dark:bg-slate-700">
                  <span className="inline-flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:0ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:300ms]" />
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 p-4 dark:border-slate-700">
            <div className="mb-3 flex flex-wrap gap-2">
              {AI_PRESET_QUERIES.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  disabled={loading}
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600 transition-colors hover:border-brand-300 hover:bg-brand-50 disabled:opacity-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-brand-900/20"
                >
                  {q}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend(input)
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="اكتب سؤالك هنا..."
                className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
              />
              <Button type="submit" disabled={loading || !input.trim()}>
                <Send className="h-4 w-4" />
                إرسال
              </Button>
            </form>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}
