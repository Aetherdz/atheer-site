import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowLeft,
  Cpu,
  Download,
  Github,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  Radio,
  Server,
  Shield,
  Smartphone,
  Star,
  UserCheck,
  Zap,
} from 'lucide-react';
import { CopyBlock } from '../components/CopyBlock';
import { TerminalSimulator } from '../components/TerminalSimulator';
import { INSTALL_COMMANDS, LINKS } from '../data/links';
import { useLatestRelease } from '../hooks/useLatestRelease';

const METRICS = [
  {
    value: '85% - 95%',
    label: 'تسريع المعالجة الداخلية',
    sub: 'بفضل كاش RAM وتقليل عمليات القرص',
  },
  {
    value: '0 ms',
    label: 'بدء حذف السبام والروابط',
    sub: 'استجابة فورية لجهات الاتصال وملفات .vcf',
  },
  {
    value: '6',
    label: 'مكتبات فقط (حجم 114 KB)',
    sub: 'يعمل بسلاسة تامة حتى على 256MB RAM',
  },
  {
    value: '54',
    label: 'أمراً مدمجاً + أزرار تفاعلية',
    sub: 'حماية خلفية مستمرة بدون Rate Limit',
  },
];

const CAPABILITIES = [
  {
    title: 'درع Rate Limit وكاش RAM فائق',
    file: 'waCache.js',
    icon: Cpu,
    accent: 'text-[#00E5FF]',
    wide: true,
    description:
      'يعتمد على cachedGroupMetadata وفهرسة المشرفين بزمن O(1) مع كاش RAM مباشر لمفاتيح Signal لتفادي استدعاءات واتساب المتكررة ومنع الحظر المؤقت والضغط على الخادم.',
  },
  {
    title: 'حارس طلبات الانضمام الذكي',
    file: 'join-guard.js',
    icon: UserCheck,
    accent: 'text-emerald-400',
    wide: true,
    description:
      'يفحص طلبات الانضمام تلقائياً عبر USync: يقبل فوراً من ليس لديه جهاز مرتبط، ويرفض تلقائياً رابطي البوتات والقائمة السوداء ومفاتيح الدول المحظورة، مع رسالة دخول تلقائية مخصصة.',
  },
  {
    title: 'طارد رابطي البوتات بعد الدخول',
    file: 'anti-bot-link.js',
    icon: Lock,
    accent: 'text-[#00E5FF]',
    wide: false,
    description:
      'يرصد أي عضو غير مشرف يقوم بربط جهاز أو بوت بعد انضمامه ويطرده تلقائياً، مع استثناء صارم ودائم للمشرفين والأونر.',
  },
  {
    title: 'محرك حذف السبام بسرعة 0ms',
    file: 'anti-contact.js · anti-link.js',
    icon: Zap,
    accent: 'text-emerald-400',
    wide: false,
    description:
      'استجابة فورية في نفس اللحظة لحذف رسائل جهات الاتصال وملفات .vcf الخبيثة، إضافة إلى حذف الروابط تلقائياً بدون طرد وبضبط مرن.',
  },
  {
    title: 'مراقب الأجهزة ولوحة إعدادات مرقّمة',
    file: 'deviceMonitor.js · settings.js',
    icon: Radio,
    accent: 'text-[#00E5FF]',
    wide: false,
    description:
      'فحص تلقائي للأجهزة المرتبطة كل 10 ثوانٍ، إخفاء وإظهار لوق التيرمنال فورياً عبر .لوق، ولوحة .اعدادات مرقّمة لإدارة كامل النظام من واتساب.',
  },
];

export function HomePage() {
  const release = useLatestRelease();

  return (
    <div className="relative">
      {/* Subtle Top Hero Glow */}
      <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[540px]" aria-hidden="true" />

      {/* ── Hero Section ── */}
      <section className="relative mx-auto max-w-7xl px-4 pt-7 pb-10 sm:px-6 sm:pt-14 sm:pb-14 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6">
            <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#00E5FF]/30 bg-[#0B111C] px-3.5 py-1.5 text-xs font-semibold text-slate-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>الإصدار المستقر {release.tag}</span>
              <span className="text-slate-600">//</span>
              <span className="text-[#00E5FF]">مفتوح المصدر</span>
              {release.stars !== null && release.stars > 0 && (
                <>
                  <span className="text-slate-600">//</span>
                  <span className="inline-flex items-center gap-1 font-mono text-amber-300" dir="ltr">
                    <Star className="h-3 w-3 fill-amber-300" />
                    {release.stars}
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display text-3xl font-black leading-[1.2] text-white sm:text-4xl lg:text-[46px]">
              أثير v2.0 — بوت حماية وإدارة مجموعات واتساب بسرعة فائقة
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">
              محرك مستقل ومفتوح المصدر مبني بـ <strong className="font-semibold text-white">6 مكتبات خفيفة فقط</strong>
              ، يوفر حذف سبام فوري بـ <span className="font-mono text-[#00E5FF]">0ms</span> وكاش RAM
              لمفاتيح Signal مع صدّ كامل للـ <span className="font-mono text-emerald-400">Rate Limit</span> —
              يعمل بكفاءة كاملة على Termux وأصغر السيرفرات المجانية.
            </p>

            {/* Primary CTA Buttons — crisp symmetric mobile layout */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center">
              <a
                href={release.zipUrl}
                className="col-span-2 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#00E5FF] px-4 py-2.5 text-sm font-extrabold text-[#05080F] transition-colors hover:bg-[#3AEBFF] sm:col-span-1"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>تحميل {release.tag} (ZIP · {release.sizeKB}KB)</span>
              </a>

              <a
                href={LINKS.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-700/90 bg-[#0B111C] px-3.5 py-2.5 text-sm font-bold text-slate-100 transition-colors hover:border-slate-500 hover:bg-[#0F1725]"
              >
                <Github className="h-4 w-4 shrink-0" />
                <span>GitHub</span>
              </a>

              <Link
                to="/commands"
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#0B111C]/60 px-3.5 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
              >
                <span>الأوامر (54)</span>
                <ArrowLeft className="h-4 w-4 shrink-0" />
              </Link>
            </div>

            {/* Quick Universal 1-Line Installer */}
            <div className="mt-7">
              <CopyBlock
                label="أمر التثبيت السريع الشامل (Termux و Linux)"
                code={INSTALL_COMMANDS.universal}
                accent="cyan"
              />
            </div>
          </div>

          {/* Interactive TUI Terminal Preview Column */}
          <div className="lg:col-span-6">
            <TerminalSimulator />
          </div>
        </div>
      </section>

      {/* ── Real Performance Metrics Strip ── */}
      <section
        aria-label="أرقام الأداء الحقيقية"
        className="border-y border-slate-800/80 bg-[#0B111C]/75"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-slate-800/80 divide-x-reverse lg:grid-cols-4 lg:divide-y-0">
          {METRICS.map((metric) => (
            <div key={metric.label} className="px-5 py-7 sm:px-7">
              <div className="text-right">
                <span
                  dir="ltr"
                  className="inline-block font-mono text-2xl font-bold tracking-tight text-[#00E5FF] sm:text-3xl"
                >
                  {metric.value}
                </span>
              </div>
              <div className="mt-2 font-display text-sm font-bold text-white sm:text-base">
                {metric.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{metric.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Core Capabilities Bento / Architectural Grid ── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#00E5FF]">
              <Layers className="h-3.5 w-3.5" />
              <span>// CORE ARCHITECTURE</span>
            </div>
            <h2 className="font-display text-2xl font-black text-white sm:text-3xl">
              بنية حماية هندسية بدون ثقل أو حزم زائدة
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
              كل وحدة في أثير مصممة لغرض محدد يعمل بالتوازي دون تعطيل الرسائل أو استهلاك ذاكرة السيرفر.
            </p>
          </div>
          <Link
            to="/commands"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#00E5FF] transition-colors hover:text-[#66F0FF]"
          >
            <span>استعرض جميع أوامر الحماية والنظام</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <article
                key={cap.title}
                className={`group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B111C] p-6 transition-colors hover:border-slate-700 hover:bg-[#0E1624] ${
                  cap.wide ? 'md:col-span-3' : 'md:col-span-2'
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-[#070B12]">
                      <Icon className={`h-5 w-5 ${cap.accent}`} />
                    </div>
                    <span
                      dir="ltr"
                      className="rounded-md border border-slate-800 bg-[#070B12] px-2.5 py-1 font-mono text-[11px] text-slate-400"
                    >
                      {cap.file}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {cap.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── Quick Start Pathways (Termux vs 24/7 Hosting) ── */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Link
            to="/termux"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B111C] p-6 transition-all hover:border-[#00E5FF]/50 hover:bg-[#0F1725] sm:p-8"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#00E5FF]/30 bg-[#00E5FF]/10 text-[#00E5FF]">
                  <Smartphone className="h-6 w-6" />
                </span>
                <span className="font-mono text-xs text-slate-500">01 // ANDROID</span>
              </div>
              <h3 className="font-display text-xl font-black text-white sm:text-2xl">
                التشغيل من الهاتف عبر Termux
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                دليل مباشر من 6 خطوات قصيرة للمبتدئين: من تحميل النسخة الصحيحة من F-Droid وحتى الربط
                بكود واتساب، مع شرح تعديل <code className="font-mono text-slate-200">config.js</code> عبر MT Manager.
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#00E5FF]">
              <span>افتح دليل Termux السريع</span>
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </div>
          </Link>

          <Link
            to="/hosting"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B111C] p-6 transition-all hover:border-emerald-500/50 hover:bg-[#0F1725] sm:p-8"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                  <Server className="h-6 w-6" />
                </span>
                <span className="font-mono text-xs text-slate-500">02 // CLOUD 24/7</span>
              </div>
              <h3 className="font-display text-xl font-black text-white sm:text-2xl">
                استضافة مجانية 24/7 بدون بطاقة وبدون أوراكل
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                مقارنة وشرح عملي لأفضل 4 استضافات مجانية لا تنام (Wispbyte، SillyDev، KataBump، Lunafy)
                مع مولّد <code className="font-mono text-slate-200">config.js</code> الفوري بضغطة زر.
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-400">
              <span>افتح دليل الاستضافة والمولّد</span>
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </div>
          </Link>
        </div>

        {/* Suggestions, Feedback & Bug Reports Contact Bar */}
        <div className="mt-5 rounded-2xl border border-slate-800/90 bg-[#0B111C] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="mb-1.5 inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-[#00E5FF]">
                <MessageSquare className="h-3.5 w-3.5" />
                <span>// FEEDBACK &amp; SUPPORT</span>
              </div>
              <h3 className="font-display text-lg font-extrabold text-white">
                عندك اقتراح أمر جديد، فكرة تطوير، أو مشكلة؟
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                تواصل مباشرة مع المطوّر لإرسال اقتراحات الأوامر أو الإبلاغ عن أي خطأ لتطوير النسخ القادمة.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center">
              <a
                href={LINKS.contactMailto}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-3.5 py-2 text-xs font-bold text-[#00E5FF] transition-colors hover:bg-[#00E5FF]/20"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span className="font-mono" dir="ltr">{LINKS.contactEmail}</span>
              </a>

              <a
                href={LINKS.contactWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold text-emerald-300 transition-colors hover:bg-emerald-500/20"
              >
                <MessageSquare className="h-4 w-4 shrink-0" />
                <span className="font-mono" dir="ltr">{LINKS.contactPhoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Open Source Assurance Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800/80 bg-[#0B111C]/70 px-5 py-3.5 text-xs text-slate-300 sm:text-sm">
          <div className="flex items-center gap-2.5">
            <Shield className="h-4 w-4 shrink-0 text-[#00E5FF]" />
            <span>
              الكود مفتوح المصدر بالكامل وقابل للمراجعة — <strong className="text-white">6 مكتبات</strong> رسمية بدون تشفير أو ملفات مخفية.
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
            <Activity className="h-4 w-4" />
            <span>Node.js &gt;= 20 LTS</span>
          </div>
        </div>
      </section>
    </div>
  );
}
