# منصة الكرافانات — Caravan Platform

منصة رقمية عالمية لمصنع كرافانات في قطر، تتضمن مُهيئ تصميم تفاعلي (Configurator)،
نظام طلبات وعروض أسعار، حساب عملاء، ولوحة تحكم كاملة.

هذه الوثيقة تغطي **Sprint 1: البنية التحتية الأساسية** فقط. لا صفحات أعمال حقيقية بعد.

## المكدس التقني (Tech Stack)

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS** — نظام تصميم مخصص (راجع `tailwind.config.ts`)
- **Prisma ORM** + **PostgreSQL**
- **NextAuth v5** (بيانات اعتماد + Google، قابل للتوسع لمزودين آخرين)
- **Zustand** — حالة الواجهة العامة (Toasts)
- **Framer Motion** — الحركات والانتقالات
- **ESLint + Prettier** (مع `prettier-plugin-tailwindcss`)

## البدء السريع

### 1. المتطلبات

- Node.js 20 أو أحدث
- PostgreSQL 15 أو أحدث (محليًا أو عبر خدمة مُدارة)

### 2. التثبيت

```bash
npm install
```

### 3. متغيرات البيئة

```bash
cp .env.example .env
```

عدّل القيم التالية على الأقل قبل التشغيل:

- `DATABASE_URL` و `DIRECT_URL`
- `AUTH_SECRET` (يُنشأ بالأمر: `openssl rand -base64 32`)

### 4. قاعدة البيانات

```bash
npm run prisma:migrate   # ينشئ الجداول من schema.prisma
npm run prisma:seed      # يعبّئ الموديلات الأربعة وفئات المُهيئ وحساب مدير عام
```

> بيانات دخول المدير العام الافتراضية بعد الـ seed:
> `admin@caravan-factory.qa` / `ChangeMeImmediately!123` > **يجب تغيير كلمة المرور فورًا في أول استخدام فعلي.**

### 5. التشغيل

```bash
npm run dev
```

الموقع سيعمل على http://localhost:3000

### أوامر مفيدة أخرى

```bash
npm run lint          # فحص الكود
npm run format        # تنسيق الكود تلقائيًا
npm run typecheck     # فحص أنواع TypeScript دون بناء
npm run prisma:studio # واجهة مرئية لقاعدة البيانات
npm run build         # بناء نسخة الإنتاج
```

## هيكل المشروع

```
src/
├── app/                    # المسارات (App Router)
│   ├── api/auth/[...nextauth]/route.ts
│   ├── layout.tsx          # Layout الرئيسي + الخطوط + الهيدر/الفوتر
│   ├── page.tsx            # صفحة رئيسية مؤقتة (تُستبدل بالكامل في Sprint 2)
│   ├── globals.css
│   ├── not-found.tsx       # صفحة 404 مخصصة
│   ├── error.tsx           # حدود الخطأ العامة
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── ui/                 # مكتبة المكونات القابلة لإعادة الاستخدام
│   └── layout/             # الهيدر، الفوتر، قائمة الجوال
├── config/site.ts          # روابط التنقل وبيانات الموقع العامة
├── lib/
│   ├── auth.ts              # إعداد NextAuth
│   ├── prisma.ts            # Prisma Client singleton
│   └── utils.ts              # دوال مساعدة (cn, formatPrice...)
├── store/useUIStore.ts       # حالة الإشعارات (Zustand)
├── middleware.ts              # حماية مسارات /account و /admin
└── types/next-auth.d.ts       # تمديد أنواع الجلسة

prisma/
├── schema.prisma
└── seed.ts
```

## نظام التصميم (Design Tokens)

كل الألوان والخطوط والمقاييس معرّفة مركزيًا في `tailwind.config.ts` ولا يجب أبدًا
كتابة قيم Hex أو أحجام خطوط مباشرة داخل المكونات — استخدم فقط الأصناف الدلالية
(`bg-qatari-gold`, `text-desert-night`, `font-display`... إلخ).

## الأمان (تم تطبيقه في هذه المرحلة)

- ترويسات HTTP أمنية (`X-Frame-Options`, `X-Content-Type-Options`, إلخ) في `next.config.ts`
- تشفير كلمات المرور بـ `bcryptjs` قبل التخزين
- حماية مسارات الحساب ولوحة التحكم عبر `middleware.ts` بناءً على الدور (Role)
- لا كلمات مرور أو مفاتيح حقيقية داخل الكود؛ كل شيء عبر متغيرات البيئة

## الحالة الحالية

✅ **Sprint 1 مكتمل** — البنية التحتية
✅ **Sprint 2 مكتمل** — الصفحة الرئيسية
✅ **Sprint 3 مكتمل** — كتالوج الموديلات
✅ **Sprint 4 مكتمل** — المُهيئ ثنائي الأبعاد + ملخص التصميم + تصدير PDF
✅ **Sprint 5 مكتمل** — لوحة التحكم الكاملة (`/admin`)
✅ **Sprint 6 مكتمل** — نظام طلب عروض الأسعار (`/quote`)
✅ **Sprint 7 مكتمل** — حساب العميل الكامل (`/account`)
✅ **Sprint 8 مكتمل** — صفحات المحتوى (المدونة، المعرض، من نحن، الأسئلة الشائعة، الشحن، الضمان، التواصل)

**🎉 كل الـ Sprints الثمانية مكتملة — المشروع جاهز وظيفيًا بالكامل حسب وثائق SRS وUI/UX وProduct Design المعتمدة.**

### ملاحظة حول الدفع والحجز

لا توجد أي بوابة دفع إلكتروني على الموقع حاليًا بناءً على طلب صريح. تدفق العمل هو:
العميل يبني تصميمه في المُهيئ ← يرسل طلب عرض سعر (`/quote`) ← فريق المبيعات
يتواصل معه يدويًا (هاتف/واتساب) لإتمام الاتفاق والدفع خارج الموقع ← الموظف يسجّل
الطلب يدويًا من لوحة التحكم (`/admin/quotes` ثم `/admin/orders`) ويحدّث حالة
التصنيع/الشحن من هناك.

### الوصول للوحة التحكم

سجّل الدخول بحساب المدير العام الذي أنشأه `prisma:seed` (`admin@caravan-factory.qa`
/ `ChangeMeImmediately!123`) من صفحة `/login` ثم توجّه إلى `/admin`. الوصول محمي
بطبقتين: `middleware.ts` (فحص أولي على Edge) و`requireAdmin()`/`requireSuperAdmin()`
(فحص إضافي داخل كل صفحة/Server Action حساسة).

### حساب عميل تجريبي

أنشئ حسابًا جديدًا من `/register` لتجربة قسم `/account` بالكامل: طلباتي، تصاميمي
المحفوظة، مقارنة تصميمين، الفواتير، الرسائل، الإعدادات. (لن تجد فيه طلبات فعلية
إلا بعد أن يُنشئها المدير يدويًا من لوحة التحكم — راجع القسم التالي).
