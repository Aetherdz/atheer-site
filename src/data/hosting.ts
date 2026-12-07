export interface HostingProvider {
  id: 'wispbyte' | 'sillydev' | 'katabump' | 'lunafy';
  name: string;
  badge: string;
  recommended?: boolean;
  url: string;
  dashboardUrl: string;
  ram: string;
  storage: string;
  cpu: string;
  renewal: string;
  renewalWarning?: string;
  nodeSupport: string;
  summary: string;
  steps: {
    title: string;
    detail: string;
    highlight?: string;
  }[];
}

export const HOSTING_PROVIDERS: HostingProvider[] = [
  {
    id: 'wispbyte',
    name: 'Wispbyte',
    badge: 'الأفضل عموماً — موصى به',
    recommended: true,
    url: 'https://wispbyte.com',
    dashboardUrl: 'https://wispbyte.com',
    ram: '512 MB RAM',
    storage: '1 GB SSD',
    cpu: '35% CPU',
    renewal: 'تسجيل دخول كل 14 يوماً',
    nodeSupport: 'Node.js 20 / 22',
    summary:
      'أعلى ذاكرة مجانية (512MB RAM) وأطول مدة تشغيل مريحة بدون إعلانات أو بطاقة بنكية — يعمل 24/7 بلا توقف.',
    steps: [
      {
        title: 'إنشاء حساب وسيرفر Node.js مجاني',
        detail:
          'سجّل مجاناً في wispbyte.com ثم أنشئ سيرفراً جديداً واختر النوع Node.js (خطة مجانية 512MB RAM).',
      },
      {
        title: 'رفع ملف بوت أثير (ZIP) وفك ضغطه',
        detail:
          'افتح تبويب Files داخل اللوحة ← اضغط Upload وارفع ملف atheer-bot-v2.0.0.zip ← اضغط النقاط الثلاث بجانبه واختر Unarchive، وتأكد أن index.js و package.json داخل المجلد الرئيسي (/home/container).',
      },
      {
        title: 'ضبط رقمك بدون تعقيد (طريقتان)',
        detail:
          'الطريقة الأسرع: من تبويب Startup أضف متغيرات البيئة OWNER_NUMBER (رقمك بدون +) و PAIRING_PHONE و PAIRING_CODE (مثل ATHEER01). أو افتح accounts/atheer/core/config.js من تبويب Files وعدّل سطر owner واحفظه (استخدم المولّد أسفل الصفحة!).',
        highlight: 'OWNER_NUMBER=213555000000',
      },
      {
        title: 'تثبيت المكتبات والتشغيل التلقائي',
        detail:
          'من تبويب Startup تأكد أن إصدار Node.js هو 20 أو 22 وأن أمر التشغيل هو node index.js (أو npm start)، ثم اضغط Start من تبويب Console.',
        highlight: 'node index.js',
      },
      {
        title: 'إدخال كود الربط في واتساب',
        detail:
          'سيظهر كود الربط (8 أحرف) داخل Console ← افتح واتساب على هاتفك ← الأجهزة المرتبطة ← ربط جهاز ← الربط برقم الهاتف ← أدخل الكود.',
      },
      {
        title: 'الحفاظ على استمرارية السيرفر 24/7',
        detail:
          'لا توجد إعلانات ولا تجديد يومي مزعج — فقط سجّل دخولك إلى موقع Wispbyte مرة واحدة كل 14 يوماً ليبقى السيرفر نشطاً للأبد.',
      },
    ],
  },
  {
    id: 'sillydev',
    name: 'SillyDev',
    badge: 'بدون أي تجديد إطلاقاً',
    url: 'https://sillydev.co.uk',
    dashboardUrl: 'https://sillydev.co.uk',
    ram: '256 MB RAM',
    storage: '512 MB SSD',
    cpu: '25% CPU',
    renewal: 'بدون تجديد (دائم)',
    renewalWarning: 'شرط واحد فقط: يجب تشغيل السيرفر خلال أول 7 أيام من إنشائه ليبقى مفعّلاً.',
    nodeSupport: 'Node.js 20 / 22',
    summary:
      'مثالي لمن لا يريد القلق من مواعيد التجديد — يعمل 24/7 بلا تجديد وبلا تاريخ انتهاء، وبوت أثير يعمل بسلاسة تامة على 256MB RAM.',
    steps: [
      {
        title: 'إنشاء السيرفر على SillyDev',
        detail:
          'أنشئ حساباً مجانياً على sillydev.co.uk ثم أنشئ سيرفر Node.js جديد بالمواصفات المجانية (256MB RAM / 512MB تخزين).',
      },
      {
        title: 'رفع حزمة atheer-bot-v2.0.0.zip',
        detail:
          'اذهب إلى Files ← Upload ← ارفع ملف ZIP الرسمي ثم اضغط Unarchive لتظهر ملفات المشروع مباشرة في المجلد الرئيسي.',
      },
      {
        title: 'إدخال رقم الأونر وإعدادات الربط',
        detail:
          'انسخ ملف config.js الجاهز من المولّد أسفل هذه الصفحة والصقه داخل accounts/atheer/core/config.js، أو ضع OWNER_NUMBER و PAIRING_PHONE في متغيرات Startup.',
      },
      {
        title: 'تأكيد إصدار Node.js وتشغيل البوت',
        detail:
          'اختر Node 20 أو 22 من Startup، وتأكد أن ملف التشغيل هو index.js، ثم اضغط Start وانتظر ثواني حتى يثبّت الـ 6 مكتبات ويظهر كود الربط.',
        highlight: 'node index.js',
      },
      {
        title: 'تفعيل السيرفر خلال أول 7 أيام',
        detail:
          'بعد ربط واتساب بنجاح، سيبقى السيرفر يعمل 24/7 بدون الحاجة لتجديد أسبوعي. فقط تأكد من تشغيله خلال أول 7 أيام من إنشائه.',
      },
    ],
  },
  {
    id: 'katabump',
    name: 'KataBump',
    badge: 'أسهل لوحة وشبكة OVH سريعة',
    url: 'https://katabump.com',
    dashboardUrl: 'https://dashboard.katabump.com',
    ram: '308 MB RAM',
    storage: '716 MB NVMe',
    cpu: '25% CPU',
    renewal: 'ضغطة زر كل 4 أيام',
    renewalWarning: 'تنبيه مهم: يُحذف السيرفر تلقائياً بعد يوم واحد من انتهاء المدة إن لم تضغط Renew.',
    nodeSupport: 'Node.js 20 / 22',
    summary:
      'الأشهر والأسهل للمبتدئين بفضل شبكة OVHcloud السريعة وتخزين NVMe ودعم الرفع المباشر لملفات ZIP أو رابط GitHub.',
    steps: [
      {
        title: 'إنشاء السيرفر المجاني (0 Credits)',
        detail:
          'سجّل الدخول إلى dashboard.katabump.com ← اضغط Create Server ← اختر Node.js والخطة المجانية (0 credits) بدون بطاقة بنكية.',
      },
      {
        title: 'رفع البوت عبر ZIP أو GitHub مباشرة',
        detail:
          'من تبويب Files ارفع atheer-bot-v2.0.0.zip واضغط Unarchive وانقل المحتوى إلى /home/container — أو من تبويب Startup ضع رابط المستودع https://github.com/Aetherdz/atheer-bot ليسحبه تلقائياً.',
      },
      {
        title: 'ضبط رقمك (متغيرات البيئة أو config.js)',
        detail:
          'الطريقة الأسرع: أضف في Startup المتغيرات OWNER_NUMBER (رقمك بدون +) و PAIRING_PHONE و PAIRING_CODE (مثل ATHEER01) بدون لمس أي ملف. أو عدّل سطر owner داخل accounts/atheer/core/config.js واضغط Save.',
        highlight: 'OWNER_NUMBER / PAIRING_PHONE / PAIRING_CODE',
      },
      {
        title: 'ضبط أمر التشغيل وإصدار Node',
        detail:
          'تأكد من اختيار Node 20 أو 22 وأن أمر التشغيل في Startup هو node index.js.',
        highlight: 'node index.js',
      },
      {
        title: 'التشغيل وربط واتساب',
        detail:
          'اضغط Start ← انسخ كود الربط المكون من 8 أحرف من نافذة Console وأدخله في واتساب عبر (الأجهزة المرتبطة ← ربط جهاز ← الربط برقم الهاتف).',
      },
      {
        title: 'التجديد المجاني كل 4 أيام',
        detail:
          'اضغط زر Renew المجاني من لوحة التحكم مرة كل 4 أيام ليبقى السيرفر شغالاً 24/7 مجاناً (لا تتأخر أكثر من يوم بعد الانتهاء لتفادي الحذف).',
      },
    ],
  },
  {
    id: 'lunafy',
    name: 'Lunafy',
    badge: 'تجديد أسبوعي مريح',
    url: 'https://lunafy.run',
    dashboardUrl: 'https://lunafy.run',
    ram: '256 MB RAM',
    storage: '512 MB SSD',
    cpu: '0.5 vCPU',
    renewal: 'ضغطة زر كل 7 أيام',
    nodeSupport: 'Node.js 20 / 22',
    summary:
      'لوحة خفيفة وسريعة مع تجديد مجاني بضغطة زر مرة واحدة أسبوعياً واستقرار ممتاز لتشغيل أثير 24/7.',
    steps: [
      {
        title: 'إنشاء حساب وسيرفر Node.js',
        detail:
          'أنشئ حساباً مجانياً على lunafy.run ثم أنشئ سيرفر Node.js بالخطة المجانية (256MB RAM / 512MB SSD).',
      },
      {
        title: 'رفع ملف ZIP وفك الضغط',
        detail:
          'من قسم Files ارفع ملف atheer-bot-v2.0.0.zip واضغط Unarchive في المسار الرئيسي للسيرفر.',
      },
      {
        title: 'تخصيص رقم الأونر',
        detail:
          'استخدم مولّد config.js أسفل الصفحة لنسخ ملف accounts/atheer/core/config.js جاهزاً برقمك، أو اضبط OWNER_NUMBER من تبويب Startup.',
      },
      {
        title: 'التشغيل والربط',
        detail:
          'تأكد أن Startup يستخدم Node 20 أو 22 ويشغّل node index.js، ثم اضغط Start وانسخ كود الربط من Console إلى واتساب.',
        highlight: 'node index.js',
      },
      {
        title: 'التجديد الأسبوعي بضغطة واحدة',
        detail:
          'قم بالضغط على زر Renew مرة كل 7 أيام للاستمرار مجاناً بدون أي توقف للبوت.',
      },
    ],
  },
];
