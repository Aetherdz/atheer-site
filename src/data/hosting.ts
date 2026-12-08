export interface Localized {
  ar: string;
  en: string;
}

export interface HostingProvider {
  id: 'altare' | 'wispbyte' | 'sillydev' | 'katabump' | 'lunafy';
  name: string;
  badge: Localized;
  recommended?: boolean;
  /** The always-on Ubuntu VPS featured above the free panels. */
  featured?: boolean;
  url: string;
  dashboardUrl: string;
  ram: string;
  storage: string;
  cpu: string;
  renewal: Localized;
  renewalWarning?: Localized;
  nodeSupport: string;
  summary: Localized;
  steps: {
    title: Localized;
    detail: Localized;
    highlight?: string;
  }[];
}

/**
 * Altare.gg - the featured, always-on Ubuntu 24.04 VPS.
 * Free plan after a Gmail sign-in and a Discord link.
 */
export const ALTARE_VPS: HostingProvider = {
  id: 'altare',
  name: 'Altare.gg',
  badge: {
    ar: 'سيرفر Ubuntu 24.04 حقيقي يعمل 24/7',
    en: 'Real Ubuntu 24.04 server, always on',
  },
  recommended: true,
  featured: true,
  url: 'https://altare.gg',
  dashboardUrl: 'https://altare.gg',
  ram: '4 GiB RAM',
  storage: '15 GiB Disk',
  cpu: '125% CPU',
  renewal: {
    ar: 'مجاني بعد تسجيل الدخول بـ Gmail وربط Discord',
    en: 'Free after Gmail sign-in and Discord link',
  },
  nodeSupport: 'Node.js 22',
  summary: {
    ar: 'سيرفر Ubuntu 24.04 كامل بصلاحيات root، مجاني بعد تسجيل الدخول بحساب Gmail وربط Discord. أربع خطوات فقط: أنشئ تطبيقاً، اختر صورة Ubuntu 24.04، انسخ أمر SSH أو افتح Console من المتصفح، ثم شغّل أثير داخل tmux ليبقى متصلاً 24/7 بلا انقطاع.',
    en: 'A full Ubuntu 24.04 server with root access, free after a Gmail sign-in and a Discord link. Four steps: create an app, pick the Ubuntu 24.04 image, copy the SSH command or open the browser Console, then run Atheer inside tmux so it stays online 24/7.',
  },
  steps: [
    {
      title: {
        ar: 'أنشئ حسابك واربط Discord',
        en: 'Create your account and link Discord',
      },
      detail: {
        ar: 'سجّل الدخول إلى altare.gg بزر Continue with Google باستخدام بريد Gmail، ثم اربط حساب Discord من لوحة التحكم لتفعيل الخطة المجانية.',
        en: 'Sign in at altare.gg with Continue with Google using your Gmail address, then link your Discord account from the dashboard to unlock the free plan.',
      },
      highlight: 'Continue with Google',
    },
    {
      title: {
        ar: 'أنشئ تطبيقاً جديداً واختر Ubuntu 24.04',
        en: 'Create a new app and choose Ubuntu 24.04',
      },
      detail: {
        ar: 'من تبويب Apps اضغط زر + Create app البرتقالي، اكتب اسماً مثل sandbox، اختر صورة Ubuntu 24.04 LTS، ثم ضع كلمة مرور قوية للـ root.',
        en: 'In the Apps tab press the orange + Create app button, name it something like sandbox, pick the Ubuntu 24.04 LTS image, then set a strong root password.',
      },
      highlight: '+ Create app',
    },
    {
      title: {
        ar: 'انسخ أمر SSH أو افتح Console',
        en: 'Copy the SSH command or open Console',
      },
      detail: {
        ar: 'من صفحة Overview انسخ أمر SSH command بالكامل، أو اضغط Open console لتفتح شل root داخل المتصفح مباشرة.',
        en: 'On the Overview page copy the full SSH command, or press Open console to open a root shell right inside your browser.',
      },
      highlight: 'Open console',
    },
    {
      title: {
        ar: 'جهّز Ubuntu وثبّت Node.js 22',
        en: 'Prepare Ubuntu and install Node.js 22',
      },
      detail: {
        ar: 'نظام Altare يأتي بـ root فقط بدون sudo وبدون curl، لذا شغّل أمر التجهيز الجاهز الذي يثبّت curl و unzip و tmux و Node.js 22 معاً.',
        en: 'The Altare image runs as root with no sudo and no curl, so run the tested prep command that installs curl, unzip, tmux and Node.js 22 together.',
      },
      highlight: 'node -v  ->  v22.x',
    },
    {
      title: {
        ar: 'شغّل أثير داخل tmux ليبقى 24/7',
        en: 'Run Atheer inside tmux to stay online 24/7',
      },
      detail: {
        ar: 'ثبّت الحزمة الجاهزة، ابدأ جلسة tmux باسم atheer، شغّل البوت، أدخل رقمك وكود الربط، ثم اضغط Ctrl+B ثم D ليظل البوت يعمل بعد إغلاق الشاشة.',
        en: 'Install the ready bundle, start a tmux session named atheer, run the bot, enter your number and pairing code, then press Ctrl+B then D so the bot keeps running after you close the tab.',
      },
      highlight: 'tmux new -s atheer',
    },
  ],
};

/**
 * The four classic free Node.js panels. They stay right below the
 * featured Altare.gg VPS on the hosting page.
 */
export const HOSTING_PROVIDERS: HostingProvider[] = [
  {
    id: 'wispbyte',
    name: 'Wispbyte',
    badge: {
      ar: 'الأفضل بين اللوحات المجانية',
      en: 'Best of the free panels',
    },
    recommended: true,
    url: 'https://wispbyte.com',
    dashboardUrl: 'https://wispbyte.com',
    ram: '512 MB RAM',
    storage: '1 GB SSD',
    cpu: '35% CPU',
    renewal: {
      ar: 'تسجيل دخول كل 14 يوماً',
      en: 'Sign in every 14 days',
    },
    nodeSupport: 'Node.js 20 / 22',
    summary: {
      ar: 'أعلى ذاكرة مجانية (512MB RAM) وأطول مدة تشغيل مريحة بدون إعلانات أو بطاقة بنكية - يعمل 24/7 بلا توقف.',
      en: 'The highest free memory (512MB RAM) and the longest comfortable uptime, with no ads and no bank card - it runs 24/7 without stopping.',
    },
    steps: [
      {
        title: {
          ar: 'إنشاء حساب وسيرفر Node.js مجاني',
          en: 'Create a free account and Node.js server',
        },
        detail: {
          ar: 'سجّل مجاناً في wispbyte.com ثم أنشئ سيرفراً جديداً واختر النوع Node.js (خطة مجانية 512MB RAM).',
          en: 'Register for free at wispbyte.com, create a new server and choose the Node.js type (free 512MB RAM plan).',
        },
      },
      {
        title: {
          ar: 'رفع ملف بوت أثير (ZIP) وفك ضغطه',
          en: 'Upload the Atheer ZIP and unarchive it',
        },
        detail: {
          ar: 'افتح تبويب Files داخل اللوحة، اضغط Upload وارفع ملف atheer-bot.zip، ثم اضغط النقاط الثلاث بجانبه واختر Unarchive. تأكد أن index.js و package.json داخل المجلد الرئيسي.',
          en: 'Open the Files tab, press Upload and send the atheer-bot.zip file, then open the three dots next to it and choose Unarchive. Make sure index.js and package.json sit in the main folder.',
        },
      },
      {
        title: {
          ar: 'ضبط رقمك بدون تعقيد (طريقتان)',
          en: 'Set your number the easy way (two options)',
        },
        detail: {
          ar: 'الطريقة الأسرع: من تبويب Startup أضف المتغيرات OWNER_NUMBER (رقمك بدون +) و PAIRING_PHONE و PAIRING_CODE (مثل ATHEER01). أو عدّل سطر owner داخل accounts/atheer/core/config.js من تبويب Files واحفظه.',
          en: 'Fastest: in the Startup tab add OWNER_NUMBER (your number without +), PAIRING_PHONE and PAIRING_CODE (for example ATHEER01). Or edit the owner line inside accounts/atheer/core/config.js from the Files tab and save it.',
        },
        highlight: 'OWNER_NUMBER=213555000000',
      },
      {
        title: {
          ar: 'تثبيت المكتبات والتشغيل التلقائي',
          en: 'Install dependencies and start',
        },
        detail: {
          ar: 'من تبويب Startup تأكد أن إصدار Node.js هو 20 أو 22 وأن أمر التشغيل هو node index.js، ثم اضغط Start من تبويب Console.',
          en: 'In the Startup tab confirm that Node.js is version 20 or 22 and that the start command is node index.js, then press Start in the Console tab.',
        },
        highlight: 'node index.js',
      },
      {
        title: {
          ar: 'إدخال كود الربط في واتساب',
          en: 'Enter the pairing code in WhatsApp',
        },
        detail: {
          ar: 'سيظهر كود الربط (8 أحرف) داخل Console، افتح واتساب على هاتفك ثم الأجهزة المرتبطة ثم ربط جهاز ثم الربط برقم الهاتف وأدخل الكود.',
          en: 'An 8-character pairing code appears in the Console. Open WhatsApp on your phone, go to Linked devices, Link a device, Link with phone number, and type the code.',
        },
      },
      {
        title: {
          ar: 'الحفاظ على استمرارية السيرفر 24/7',
          en: 'Keep the server alive 24/7',
        },
        detail: {
          ar: 'لا توجد إعلانات ولا تجديد يومي مزعج - فقط سجّل دخولك إلى Wispbyte مرة واحدة كل 14 يوماً ليبقى السيرفر نشطاً.',
          en: 'There are no ads and no daily renewal - just sign in to Wispbyte once every 14 days to keep the server active.',
        },
      },
    ],
  },
  {
    id: 'sillydev',
    name: 'SillyDev',
    badge: {
      ar: 'بدون أي تجديد إطلاقاً',
      en: 'No renewal at all',
    },
    url: 'https://sillydev.co.uk',
    dashboardUrl: 'https://sillydev.co.uk',
    ram: '256 MB RAM',
    storage: '512 MB SSD',
    cpu: '25% CPU',
    renewal: {
      ar: 'بدون تجديد (دائم)',
      en: 'No renewal (permanent)',
    },
    renewalWarning: {
      ar: 'شرط واحد فقط: يجب تشغيل السيرفر خلال أول 7 أيام من إنشائه ليبقى مفعّلاً.',
      en: 'One condition only: start the server within the first 7 days after creating it so it stays active.',
    },
    nodeSupport: 'Node.js 20 / 22',
    summary: {
      ar: 'مثالي لمن لا يريد القلق من مواعيد التجديد - يعمل 24/7 بلا تجديد وبلا تاريخ انتهاء، وبوت أثير يعمل بسلاسة على 256MB RAM.',
      en: 'Ideal if you never want to think about renewal dates - it runs 24/7 with no renewal and no expiry date, and Atheer runs smoothly on 256MB RAM.',
    },
    steps: [
      {
        title: {
          ar: 'إنشاء السيرفر على SillyDev',
          en: 'Create the server on SillyDev',
        },
        detail: {
          ar: 'أنشئ حساباً مجانياً على sillydev.co.uk ثم أنشئ سيرفر Node.js جديد بالمواصفات المجانية (256MB RAM / 512MB تخزين).',
          en: 'Create a free account at sillydev.co.uk, then create a new Node.js server on the free specs (256MB RAM / 512MB storage).',
        },
      },
      {
        title: {
          ar: 'رفع حزمة atheer-bot.zip',
          en: 'Upload the atheer-bot.zip bundle',
        },
        detail: {
          ar: 'اذهب إلى Files ثم Upload وارفع ملف ZIP الرسمي، ثم اضغط Unarchive لتظهر ملفات المشروع مباشرة في المجلد الرئيسي.',
          en: 'Go to Files, choose Upload and send the official ZIP, then press Unarchive so the project files appear in the main folder.',
        },
      },
      {
        title: {
          ar: 'إدخال رقم الأونر وإعدادات الربط',
          en: 'Set the owner number and pairing values',
        },
        detail: {
          ar: 'انسخ ملف config.js الجاهز من المولّد أسفل هذه الصفحة والصقه داخل accounts/atheer/core/config.js، أو ضع OWNER_NUMBER و PAIRING_PHONE في متغيرات Startup.',
          en: 'Copy the ready config.js from the generator below this page and paste it into accounts/atheer/core/config.js, or set OWNER_NUMBER and PAIRING_PHONE in the Startup variables.',
        },
      },
      {
        title: {
          ar: 'تأكيد إصدار Node.js وتشغيل البوت',
          en: 'Confirm Node.js and start the bot',
        },
        detail: {
          ar: 'اختر Node 20 أو 22 من Startup، وتأكد أن ملف التشغيل هو index.js، ثم اضغط Start وانتظر ثواني حتى يثبّت المكتبات ويظهر كود الربط.',
          en: 'Pick Node 20 or 22 in Startup, confirm the start file is index.js, then press Start and wait a few seconds for the modules to install and the pairing code to appear.',
        },
        highlight: 'node index.js',
      },
      {
        title: {
          ar: 'تفعيل السيرفر خلال أول 7 أيام',
          en: 'Activate the server within 7 days',
        },
        detail: {
          ar: 'بعد ربط واتساب بنجاح سيبقى السيرفر يعمل 24/7 بدون تجديد أسبوعي. فقط تأكد من تشغيله خلال أول 7 أيام من إنشائه.',
          en: 'Once WhatsApp is linked the server keeps running 24/7 with no weekly renewal. Just make sure you start it within the first 7 days.',
        },
      },
    ],
  },
  {
    id: 'katabump',
    name: 'KataBump',
    badge: {
      ar: 'أسهل لوحة وشبكة OVH سريعة',
      en: 'Easiest panel, fast OVH network',
    },
    url: 'https://katabump.com',
    dashboardUrl: 'https://dashboard.katabump.com',
    ram: '308 MB RAM',
    storage: '716 MB NVMe',
    cpu: '25% CPU',
    renewal: {
      ar: 'ضغطة زر كل 4 أيام',
      en: 'One click every 4 days',
    },
    renewalWarning: {
      ar: 'تنبيه مهم: يُحذف السيرفر تلقائياً بعد يوم واحد من انتهاء المدة إن لم تضغط Renew.',
      en: 'Important: the server is deleted automatically one day after the period ends if you do not press Renew.',
    },
    nodeSupport: 'Node.js 20 / 22',
    summary: {
      ar: 'الأشهر والأسهل للمبتدئين بفضل شبكة OVHcloud السريعة وتخزين NVMe ودعم الرفع المباشر لملفات ZIP أو رابط GitHub.',
      en: 'The most popular and the easiest for beginners, thanks to the fast OVHcloud network, NVMe storage and direct upload of ZIP files or a GitHub link.',
    },
    steps: [
      {
        title: {
          ar: 'إنشاء السيرفر المجاني (0 Credits)',
          en: 'Create the free server (0 credits)',
        },
        detail: {
          ar: 'سجّل الدخول إلى dashboard.katabump.com ثم اضغط Create Server واختر Node.js والخطة المجانية (0 credits) بدون بطاقة بنكية.',
          en: 'Sign in at dashboard.katabump.com, press Create Server and choose Node.js with the free plan (0 credits) - no bank card needed.',
        },
      },
      {
        title: {
          ar: 'رفع البوت عبر ZIP أو GitHub مباشرة',
          en: 'Upload the bot via ZIP or GitHub',
        },
        detail: {
          ar: 'من تبويب Files ارفع atheer-bot.zip واضغط Unarchive وانقل المحتوى إلى /home/container، أو من تبويب Startup ضع رابط المستودع https://github.com/Aetherdz/atheer-bot ليسحبه تلقائياً.',
          en: 'In the Files tab upload atheer-bot.zip, press Unarchive and move the content to /home/container. Or in the Startup tab paste the repository URL https://github.com/Aetherdz/atheer-bot and let it pull automatically.',
        },
      },
      {
        title: {
          ar: 'ضبط رقمك (متغيرات البيئة أو config.js)',
          en: 'Set your number (env vars or config.js)',
        },
        detail: {
          ar: 'الطريقة الأسرع: أضف في Startup المتغيرات OWNER_NUMBER (رقمك بدون +) و PAIRING_PHONE و PAIRING_CODE (مثل ATHEER01) بدون لمس أي ملف. أو عدّل سطر owner داخل accounts/atheer/core/config.js واضغط Save.',
          en: 'Fastest: add OWNER_NUMBER (your number without +), PAIRING_PHONE and PAIRING_CODE (for example ATHEER01) in Startup without touching any file. Or edit the owner line in accounts/atheer/core/config.js and press Save.',
        },
        highlight: 'OWNER_NUMBER / PAIRING_PHONE / PAIRING_CODE',
      },
      {
        title: {
          ar: 'ضبط أمر التشغيل وإصدار Node',
          en: 'Set the start command and Node version',
        },
        detail: {
          ar: 'تأكد من اختيار Node 20 أو 22 وأن أمر التشغيل في Startup هو node index.js.',
          en: 'Make sure Node 20 or 22 is selected and that the Startup command is node index.js.',
        },
        highlight: 'node index.js',
      },
      {
        title: {
          ar: 'التشغيل وربط واتساب',
          en: 'Start and link WhatsApp',
        },
        detail: {
          ar: 'اضغط Start، ثم انسخ كود الربط المكوّن من 8 أحرف من نافذة Console وأدخله في واتساب عبر الأجهزة المرتبطة ثم ربط جهاز ثم الربط برقم الهاتف.',
          en: 'Press Start, copy the 8-character pairing code from the Console, then enter it in WhatsApp under Linked devices, Link a device, Link with phone number.',
        },
      },
      {
        title: {
          ar: 'التجديد المجاني كل 4 أيام',
          en: 'Free renewal every 4 days',
        },
        detail: {
          ar: 'اضغط زر Renew المجاني من لوحة التحكم مرة كل 4 أيام ليبقى السيرفر شغالاً 24/7 مجاناً (لا تتأخر أكثر من يوم بعد الانتهاء لتفادي الحذف).',
          en: 'Press the free Renew button in the dashboard once every 4 days to keep the server running 24/7 for free (do not wait more than a day after it expires or it gets deleted).',
        },
      },
    ],
  },
  {
    id: 'lunafy',
    name: 'Lunafy',
    badge: {
      ar: 'تجديد أسبوعي مريح',
      en: 'Comfortable weekly renewal',
    },
    url: 'https://lunafy.run',
    dashboardUrl: 'https://lunafy.run',
    ram: '256 MB RAM',
    storage: '512 MB SSD',
    cpu: '0.5 vCPU',
    renewal: {
      ar: 'ضغطة زر كل 7 أيام',
      en: 'One click every 7 days',
    },
    nodeSupport: 'Node.js 20 / 22',
    summary: {
      ar: 'لوحة خفيفة وسريعة مع تجديد مجاني بضغطة زر مرة واحدة أسبوعياً واستقرار ممتاز لتشغيل أثير 24/7.',
      en: 'A light, fast panel with a free one-click renewal once a week and excellent stability for running Atheer 24/7.',
    },
    steps: [
      {
        title: {
          ar: 'إنشاء حساب وسيرفر Node.js',
          en: 'Create an account and a Node.js server',
        },
        detail: {
          ar: 'أنشئ حساباً مجانياً على lunafy.run ثم أنشئ سيرفر Node.js بالخطة المجانية (256MB RAM / 512MB SSD).',
          en: 'Create a free account at lunafy.run, then create a Node.js server on the free plan (256MB RAM / 512MB SSD).',
        },
      },
      {
        title: {
          ar: 'رفع ملف ZIP وفك الضغط',
          en: 'Upload the ZIP and extract it',
        },
        detail: {
          ar: 'من قسم Files ارفع ملف atheer-bot.zip واضغط Unarchive في المسار الرئيسي للسيرفر.',
          en: 'In the Files section upload atheer-bot.zip and press Unarchive in the server root path.',
        },
      },
      {
        title: {
          ar: 'تخصيص رقم الأونر',
          en: 'Set the owner number',
        },
        detail: {
          ar: 'استخدم مولّد config.js أسفل الصفحة لنسخ ملف accounts/atheer/core/config.js جاهزاً برقمك، أو اضبط OWNER_NUMBER من تبويب Startup.',
          en: 'Use the config.js generator below this page to copy a ready accounts/atheer/core/config.js with your number, or set OWNER_NUMBER in the Startup tab.',
        },
      },
      {
        title: {
          ar: 'التشغيل والربط',
          en: 'Start and link',
        },
        detail: {
          ar: 'تأكد أن Startup يستخدم Node 20 أو 22 ويشغّل node index.js، ثم اضغط Start وانسخ كود الربط من Console إلى واتساب.',
          en: 'Make sure Startup uses Node 20 or 22 and runs node index.js, then press Start and copy the pairing code from the Console into WhatsApp.',
        },
        highlight: 'node index.js',
      },
      {
        title: {
          ar: 'التجديد الأسبوعي بضغطة واحدة',
          en: 'Weekly renewal in one click',
        },
        detail: {
          ar: 'اضغط زر Renew مرة كل 7 أيام للاستمرار مجاناً بدون أي توقف للبوت.',
          en: 'Press the Renew button once every 7 days to keep going for free without any bot downtime.',
        },
      },
    ],
  },
];
