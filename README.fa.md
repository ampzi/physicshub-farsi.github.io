# فیزیک‌هاب فارسی

نسخه فارسی و راست‌به‌چپ سایت PhysicsHub: شبیه‌سازی‌های تعاملی فیزیک، فرمول‌ها و مقاله‌های آموزشی.

## اجرا

```bash
npm install
npm run dev
```

سایت روی `http://localhost:3000` باز می‌شود.

## ساخت نسخه نهایی

```bash
npm run build
npm start
```

## متغیرهای محیطی

فایل `.env.example` را به `.env.local` کپی کنید. بدون این متغیرها سایت کار می‌کند، اما این بخش‌ها خاموش می‌مانند:

| متغیر | کار |
| --- | --- |
| `NEXT_PUBLIC_DISCORD_WEBHOOK_URL_FEEDBACK` | ارسال بازخورد کاربران به دیسکورد |
| `DISCORD_WEBHOOK_URL_ACTIVITY` | اعلان رخدادها در دیسکورد |
| `NEXT_PUBLIC_SUPABASE_URL` و `NEXT_PUBLIC_SUPABASE_ANON_KEY` | حساب کاربری، پریست‌های عمومی و لایک‌ها |
| `GITHUB_CLIENT_ID` و `GITHUB_CLIENT_SECRET` | ورود با گیت‌هاب برای ارسال مقاله |

## ساختار

- `app/(core)/data/articles/` — متن مقاله‌های وبلاگ
- `app/(core)/data/simulations/` — تعریف شبیه‌سازی‌ها
- `app/(core)/locales/fa.json` — رشته‌های رابط کاربری فارسی
- `public/` — تصاویر و فایل‌های ایستا

## مجوز

همان مجوز پروژه اصلی؛ فایل `LICENSE` را ببینید.
