# PRO CODERZ EGY — B2B Logistics Enterprise System

نظام لوجستيات مؤسسي جاهز للإنتاج مبني بـ **React + TypeScript + Tailwind CSS + Vite**.

## المميزات

- **Dark / Light Mode** — تبديل سلس من شريط التنقل
- **مؤشر المستخدمين النشطين** — عداد حي للمستخدمين المتصلين
- **بحث ذكي** — انتقل لأي شاشة بالاسم (أوامر النقل، المالية، العملاء...)
- **6 وحدات كاملة** — الرئيسية، المساعد الذكي، الملفات، النقل، المالية، البيانات الرئيسية
- **بيانات عربية واقعية** — جداول وتقارير جاهزة للعرض
- **Supabase Ready** — placeholder للربط مع AI API

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI Framework |
| TypeScript | Type Safety |
| Tailwind CSS | Styling |
| Vite 6 | Build Tool |
| React Router 7 | Routing |
| Lucide React | Icons |
| Supabase Client | Backend / AI |

## هيكل المشروع

```
src/
├── components/
│   ├── layout/     # Navbar, Sidebar, Search, Theme
│   └── ui/         # Card, Button, Badge
├── pages/          # 6 شاشات رئيسية
├── lib/            # navigation, mockData, supabase
├── types/          # TypeScript interfaces
├── context/        # Theme provider
└── hooks/          # useOnlineUsers
```

## التشغيل المحلي

```bash
# 1. تثبيت Node.js (إذا لم يكن مثبتاً)
# https://nodejs.org

# 2. تثبيت الحزم
npm install

# 3. تشغيل السيرفر المحلي
npm run dev

# 4. بناء للإنتاج
npm run build
```

## ربط Supabase (اختياري)

```bash
cp .env.example .env
# عدّل VITE_SUPABASE_URL و VITE_SUPABASE_ANON_KEY
```

## النشر على Vercel

1. ارفع المشروع على GitHub
2. ادخل [vercel.com](https://vercel.com) → New Project → Import
3. Framework Preset: **Vite**
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. أضف Environment Variables من `.env.example`
7. Deploy — ستحصل على رابط مثل `procoderz-egy.vercel.app`

### Domain مخصص

في Vercel → Settings → Domains → أضف `app.procoderzegy.com`

## النشر على Netlify

1. `npm run build`
2. اسحب مجلد `dist` إلى [netlify.com/drop](https://app.netlify.com/drop)
3. أو اربط GitHub repo مع Build command: `npm run build` و Publish: `dist`

## تصدير ZIP

```powershell
# من مجلد المشروع
Compress-Archive -Path * -DestinationPath procoderz-egy.zip
```

## الترخيص

© 2026 PRO CODERZ EGY — All rights reserved.
