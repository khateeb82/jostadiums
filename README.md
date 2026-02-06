# JoStadiums

منصة حجز الملاعب الرياضية في الأردن

## المميزات

- شاشة تسجيل دخول احترافية بالعربية
- تصميم عصري باستخدام Tailwind CSS
- دعم كامل للغة العربية

## التقنيات المستخدمة

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS

## التشغيل

المشروع يعمل حالياً على:

- http://localhost:3000 - الصفحة الرئيسية
- http://localhost:3000/login - صفحة تسجيل الدخول

## الأوامر المتاحة

```bash
npm run dev      # تشغيل المشروع في وضع التطوير
npm run build    # بناء المشروع للإنتاج
npm start        # تشغيل المشروع المبني
npm run lint     # فحص الكود
```

## البنية

```
src/
  app/
    login/
      page.tsx       # صفحة تسجيل الدخول
    page.tsx         # الصفحة الرئيسية
    layout.tsx       # التخطيط العام
    globals.css      # الأنماط العامة
```
