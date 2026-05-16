# ⛪ منظومة الافتقاد والاعتراف الرعوية (Coptic Church Follow-up System)

![Version](https://img.shields.io/badge/version-1.0.0-purple)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-blue)
![Bilingual](https://img.shields.io/badge/Language-Arabic%20%7C%20English-green)

نظام إلكتروني متكامل لإدارة الافتقاد والاعتراف في الكنيسة، مصمم لتسهيل العمل الرعوي وتوفير رؤية شاملة للآباء الكهنة والخدام حول احتياجات الشعب الروحية والاجتماعية.

---

## ✨ المميزات الرئيسية (Key Features)

### 🌍 دعم كامل للغتين (Bilingual Support)
- واجهة مستخدم كاملة باللغتين العربية والإنجليزية.
- دعم كامل للاتجاهات (RTL/LTR) لضمان أفضل تجربة مستخدم.

### 👥 إدارة الأدوار (Role-based Access)
- **بوابة الكاهن (Priest Portal):** لمتابعة التكليفات، جلسات الاعتراف، والإرشاد الروحي الخاص.
- **بوابة الخادم (Servant Portal):** لمتابعة المخدومين وتسجيل الزيارات والمكالمات.
- **بوابة الأدمن (Admin Portal):** لإدارة البيانات الأساسية، توزيع الخدام، ومتابعة الإحصائيات العامة.

### 📋 نظام التكليفات (Assignment System)
- توزيع المهام (افتقاد/اعتراف) على الكهنة والخدام.
- تتبع حالة المهمة (قيد الانتظار، تم التنفيذ، متأخرة).

### 📓 سجل الاعترافات والإرشاد (Confession & Guidance)
- **خصوصية تامة:** سجل خاص بالآباء الكهنة فقط لا يظهر للخدام أو الأدمن.
- تتبع تاريخ آخر اعتراف تلقائياً وربطه بالإشعارات.
- تسجيل ملاحظات الإرشاد الروحي لكل شخص.

### 📊 إحصائيات وبيانات شاملة
- عرض بيانات الشخص (شخصية، عائلية، روحية، وظيفية).
- حساب تلقائي لآخر زيارة وآخر اعتراف من واقع السجل الفعلي.
- تنبيهات بأعياد الميلاد والمناسبات القادمة.

---

## 🚀 التقنيات المستخدمة (Tech Stack)

- **Frontend:** [Next.js 15](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Notifications:** [SweetAlert2](https://sweetalert2.github.io/)
- **State Management:** React Context API & Hooks

---

## 🛠️ التشغيل والتركيب (Installation)

1. قم بتحميل المشروع (Clone):
```bash
git clone https://github.com/your-username/church-followup-system.git
```

2. تثبيت الحزم (Install dependencies):
```bash
npm install
```

3. تشغيل المشروع في وضع التطوير (Run development server):
```bash
npm run dev
```

4. افتح المتصفح على: `http://localhost:3000`

---

## 📂 هيكلة المشروع (Project Structure)

```text
src/
├── app/              # المسارات وصفحات التطبيق (App Router)
├── components/       # المكونات القابلة لإعادة الاستخدام (Shared, Priest, Servant, Admin)
├── hooks/            # الخطافات المخصصة (useLanguage, etc.)
├── lib/              # الدوال المساعدة، البيانات الوهمية (Mock-data)، التنبيهات
├── types/            # تعريفات TypeScript
└── context/          # إدارة الحالة (LanguageProvider, ThemeProvider)
```

---

## 🎨 فلسفة التصميم (Design Philosophy)

تم تصميم النظام بواجهة **Premium** تعتمد على:
- **Glassmorphism:** استخدام الشفافية والظلال الناعمة.
- **Micro-interactions:** حركات بسيطة تعزز تجربة المستخدم.
- **Color Palette:** لوحة ألوان هادئة وراقية تناسب الروح الرعوية (Purple & Gold accents).
- **Responsive:** تصميم متوافق مع كافة أحجام الشاشات (Mobile-First).

---

## 📜 ترخيص (License)

هذا المشروع متاح تحت ترخيص MIT.

---

## 📞 للتواصل (Contact)

إذا كان لديك أي استفسار أو اقتراح، لا تتردد في التواصل معنا.

**صنع بكل ❤️ لخدمة الكنيسة**
