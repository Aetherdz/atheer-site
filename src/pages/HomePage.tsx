import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Github,
  ImageOff,
  Lock,
  PackageCheck,
  Radio,
  Server,
  Shield,
  Smartphone,
  Star,
  UserCheck,
  Zap,
} from 'lucide-react';
import { CopyBlock } from '../components/CopyBlock';
import { SuggestionBox } from '../components/SuggestionBox';
import { TerminalSimulator } from '../components/TerminalSimulator';
import { useLang } from '../contexts/LangContext';
import { BOT_COMMANDS } from '../data/commands';
import { INSTALL_COMMANDS, LINKS } from '../data/links';
import { useLatestRelease } from '../hooks/useLatestRelease';

export function HomePage() {
  const release = useLatestRelease();
  const { t, isEn } = useLang();
  const ArrowIcon = isEn ? ArrowRight : ArrowLeft;

  const METRICS = [
    {
      value: '0 ms',
      label: t('حذف فوري للسبام والروابط', 'Instant Spam & Link Deletion'),
      sub: t('يمسح جهات الاتصال والروابط في نفس اللحظة', 'Removes spam contacts & links instantly'),
      color: 'text-[#00E5FF]',
    },
    {
      value: '15s',
      label: t('قفل تلقائي عند الإغراق', 'Auto-Lock on Chat Flood'),
      sub: t('يقفل الشات 15 ثانية ويعيد فتحه تلقائياً', 'Locks chat for 15s then reopens automatically'),
      color: 'text-emerald-400',
    },
    {
      value: String(BOT_COMMANDS.length),
      label: t('أمراً مع أزرار تفاعلية', 'Commands & Interactive Buttons'),
      sub: t('تحكم بضغطة زر من داخل واتساب بدون حفظ أوامر', 'Tap-to-toggle settings right inside WhatsApp'),
      color: 'text-violet-400',
    },
    {
      value: '24/7',
      label: t('خفيف ولا يفصل', 'Lightweight & Always-On'),
      sub: t('يعمل بسلاسة على Termux والاستضافات المجانية', 'Runs smoothly on Termux & free 24/7 panels'),
      color: 'text-amber-400',
    },
  ];

  const CAPABILITIES = [
    {
      title: t('لوحة تحكم بأزرار حقيقية داخل واتساب', 'Interactive Button Control Panel'),
      tag: t('سهل وسريع', 'Tap Control'),
      icon: Shield,
      iconBox: 'border-cyan-500/35 bg-cyan-500/12 text-[#00E5FF]',
      borderHover: 'hover:border-cyan-500/45',
      wide: true,
      description: t(
        'شغّل وأوقف أي حماية بضغطة زر داخل قائمة .اعدادات بدون الحاجة لكتابة أوامر طويلة، مع اختيار قروب الإشعارات بكلمة واحدة.',
        'Toggle every protection with interactive WhatsApp buttons inside .اعدادات — zero command memorizing, plus 1-word notification group setup.'
      ),
    },
    {
      title: t('فحص الطلبات وطرد رابطي البوتات', 'Smart Join Guard & Anti-Bot Kick'),
      tag: t('حماية القروب', 'Group Shield'),
      icon: UserCheck,
      iconBox: 'border-emerald-500/35 bg-emerald-500/12 text-emerald-400',
      borderHover: 'hover:border-emerald-500/45',
      wide: true,
      description: t(
        'يقبل تلقائياً الطلبات النظيفة التي لا تملك جهازاً مرتبطاً، ويراقب كل من ينضم بصمت لمدة 12 ساعة عبر .راقب للتحقق من ربط البوتات والأجهزة، مع استثناء كامل ودائم للمشرفين.',
        'Auto-approves clean requests with no linked device and silently watches every new join for 12 hours via .راقب to check for linked bots and devices, always exempting admins.'
      ),
    },
    {
      title: t('مضاد السبام والقفل التلقائي 15 ثانية', 'Anti-Flood & 15s Auto-Lock'),
      tag: '.سبام',
      icon: Zap,
      iconBox: 'border-amber-500/35 bg-amber-500/12 text-amber-400',
      borderHover: 'hover:border-amber-500/45',
      wide: false,
      description: t(
        'إذا أرسل شخص أكثر من 5 رسائل متتالية أو رسالة تعليق ثقيلة، يحذفها البوت ويقفل الشات 15 ثانية ثم يعيد فتحه تلقائياً.',
        'If a member floods over 5 messages or sends a lag crash text, Atheer deletes them, locks chat for 15s, and reopens it automatically.'
      ),
    },
    {
      title: t('حذف الروابط وجهات الاتصال وحالات القروب', 'Anti-Link, Anti-Contact & Group Status'),
      tag: '.روابط · .حالات',
      icon: ImageOff,
      iconBox: 'border-violet-500/35 bg-violet-500/12 text-violet-400',
      borderHover: 'hover:border-violet-500/45',
      wide: false,
      description: t(
        'يمسح الروابط تلقائياً بدون طرد، ويطرد مرسل جهات الاتصال فورياً، ويحذف حالات القروب المزعجة من الأعضاء مع استثناء المشرفين.',
        'Auto-deletes links without kicking, kicks contact spammers instantly, and deletes member group statuses while always protecting admins.'
      ),
    },
    {
      title: t('مراقب الأجهزة وتقييد الردود والتحديث التلقائي', 'Device Monitor, Cooldown & Auto-Update'),
      tag: '.اجهزة · .تحديث',
      icon: Radio,
      iconBox: 'border-rose-500/35 bg-rose-500/12 text-rose-300',
      borderHover: 'hover:border-rose-500/45',
      wide: false,
      description: t(
        'ينبّهك فوراً لو ارتبط أي جهاز جديد بحسابك كل 10 ثوانٍ، ويمنع سبام الأوامر بالتقييد، مع تحديث البوت بضغطة زر عبر .تحديث.',
        'Checks linked devices every 10s with instant alerts, throttles command spam silently, and self-updates from GitHub in one command.'
      ),
    },
  ];

  return (
    <div className="relative">
      <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[560px]" aria-hidden="true" />

      {/* ── Hero Section ── */}
      <section className="relative mx-auto max-w-7xl px-4 pt-7 pb-10 sm:px-6 sm:pt-14 sm:pb-14 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-violet-500/35 bg-[#0B111C] px-3.5 py-1.5 text-xs font-semibold text-slate-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-[#00E5FF]">{t('مجاني ومفتوح المصدر', 'Free & Open Source')}</span>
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
              {t(
                'أثير — بوت حماية وإدارة مجموعات واتساب',
                'Atheer — Fast WhatsApp Group Protection Bot'
              )}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">
              {t(
                'احمِ قروباتك من السبام والروابط وجهات الاتصال ورابطي البوتات بسرعة فورية وبأزرار تفاعلية سهلة داخل واتساب — يعمل على Termux وأي استضافة مجانية خلال دقيقتين.',
                'Protect your WhatsApp groups from spam, links, contact bombs, and rogue bots at 0ms speed with interactive WhatsApp buttons — ready on Termux or any free host in 2 minutes.'
              )}
            </p>

            {/* Primary Download & Action Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center">
              <a
                href={release.readyZipUrl}
                className="col-span-2 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#00E5FF] px-4 py-2.5 text-sm font-extrabold text-[#05080F] transition-colors hover:bg-[#3AEBFF] sm:col-span-1"
              >
                <PackageCheck className="h-4 w-4 shrink-0" />
                <span>
                  {t(
                    `تحميل جاهز بالمكتبات (${release.readySizeMB}MB)`,
                    `Ready ZIP w/ Modules (${release.readySizeMB}MB)`
                  )}
                </span>
              </a>

              <a
                href={release.zipUrl}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/12 px-3.5 py-2.5 text-sm font-bold text-emerald-300 transition-colors hover:bg-emerald-500/20"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>
                  {t(`نسخة خفيفة (${release.sizeKB}KB)`, `Light ZIP (${release.sizeKB}KB)`)}
                </span>
              </a>

              <a
                href={LINKS.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-700/90 bg-[#0B111C] px-3.5 py-2.5 text-sm font-bold text-slate-100 transition-colors hover:border-slate-500"
              >
                <Github className="h-4 w-4 shrink-0" />
                <span>GitHub</span>
              </a>
            </div>

            {/* Short Installer + Run */}
            <div className="mt-6 space-y-2.5">
              <CopyBlock
                label={t(
                  'التثبيت السريع بسطر واحد (Termux ولينكس)',
                  'One-Line Auto Installer (Termux & Linux)'
                )}
                code={INSTALL_COMMANDS.universal}
                accent="cyan"
              />
              <CopyBlock
                label={t(
                  'بعدها شغّل البوت مباشرة (سيطلب رقمك ثم كود من 8 أرقام)',
                  'Then run directly (asks for your phone & 8-char pairing code)'
                )}
                code={INSTALL_COMMANDS.runDirect}
                compact
                accent="emerald"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <TerminalSimulator />
          </div>
        </div>
      </section>

      {/* ── Multi-Color Metrics Strip ── */}
      <section className="border-y border-slate-800/80 bg-[#0B111C]/75">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-slate-800/80 divide-x-reverse lg:grid-cols-4 lg:divide-y-0">
          {METRICS.map((metric) => (
            <div key={metric.label} className="px-5 py-6 sm:px-7">
              <div className={isEn ? 'text-left' : 'text-right'}>
                <span
                  dir="ltr"
                  className={`inline-block font-mono text-2xl font-bold tracking-tight sm:text-3xl ${metric.color}`}
                >
                  {metric.value}
                </span>
              </div>
              <div className="mt-1.5 font-display text-sm font-bold text-white sm:text-base">
                {metric.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{metric.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Brand Identity Showcase + Multi-Color Capabilities ── */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-10 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B111C] p-5 md:grid-cols-12 sm:p-7">
          <div className="md:col-span-5">
            <img
              src="/atheer-identity.svg"
              alt={t('الهوية البصرية لبوت أثير', 'Atheer Bot Visual Identity')}
              className="w-full rounded-xl border border-slate-800/80 shadow-lg"
            />
          </div>
          <div className="md:col-span-7">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-400">
              <Lock className="h-3.5 w-3.5" />
              <span>{t('هوية أثير المستقلة', 'Independent Atheer Brand')}</span>
            </div>
            <h2 className="font-display text-2xl font-black text-white sm:text-3xl">
              {t(
                'كل ما تحتاجه لحماية قروبك في مكان واحد',
                'Everything you need to protect your groups in one place'
              )}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
              {t(
                'لا إضافات معقدة ولا ملفات صوتية ثقيلة ولا تعليق في القروبات المزدحمة — ارفع النسخة الجاهزة أو ثبّتها بسطر واحد، أدخل رقمك، وتحكّم بكل شيء عبر الأزرار مباشرة.',
                'No bloat, no heavy files, and zero lag in busy groups — upload the ready ZIP or run one line, enter your phone number, and control everything with buttons.'
              )}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                to="/commands"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/12 px-4 py-2 text-xs font-bold text-violet-300 transition-colors hover:bg-violet-500/20"
              >
                <span>{t(`تصفح جميع الأوامر (${BOT_COMMANDS.length})`, `Browse All ${BOT_COMMANDS.length} Commands`)}</span>
                <ArrowIcon className="h-4 w-4" />
              </Link>
              <a
                href="#suggest"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/12 px-4 py-2 text-xs font-bold text-amber-300 transition-colors hover:bg-amber-500/20"
              >
                <span>{t('أرسل اقتراح أمر للمطوّر', 'Send a Suggestion')}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <article
                key={cap.title}
                className={`group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B111C] p-6 transition-colors ${cap.borderHover} ${
                  cap.wide ? 'md:col-span-3' : 'md:col-span-2'
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${cap.iconBox}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-md border border-slate-800 bg-[#070B12] px-2.5 py-1 text-[11px] font-bold text-slate-300">
                      {cap.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {cap.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── Pathways + Suggestion Box ── */}
      <section className="mx-auto max-w-7xl space-y-6 px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Link
            to="/termux"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-cyan-500/25 bg-[#0B111C] p-6 transition-all hover:border-[#00E5FF]/60 sm:p-7"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/12 text-[#00E5FF]">
                  <Smartphone className="h-6 w-6" />
                </span>
                <span className="rounded-md bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] font-bold text-[#00E5FF]">
                  ANDROID · TERMUX
                </span>
              </div>
              <h3 className="font-display text-xl font-black text-white">
                {t('التشغيل من هاتفك عبر Termux', 'Run on Android with Termux')}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {t(
                  'شرح مبسط للمبتدئين: أمر واحد يثبّت كل شيء ثم node . لربط رقمك، مع شرح تعديل الملفات بـ MT Manager.',
                  'Simple step-by-step guide: one line installs everything, then node . pairs your number, plus an MT Manager guide.'
                )}
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#00E5FF]">
              <span>{t('افتح دليل Termux السريع', 'Open Termux Guide')}</span>
              <ArrowIcon className="h-4 w-4" />
            </div>
          </Link>

          <Link
            to="/hosting"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/25 bg-[#0B111C] p-6 transition-all hover:border-emerald-500/60 sm:p-7"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/12 text-emerald-400">
                  <Server className="h-6 w-6" />
                </span>
                <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-400">
                  FREE 24/7
                </span>
              </div>
              <h3 className="font-display text-xl font-black text-white">
                {t('استضافة مجانية 24/7 بدون بطاقة', 'Free 24/7 Hosting — No Credit Card')}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {t(
                  'أفضل 4 لوحات مجانية لا تفصل (Wispbyte، SillyDev، KataBump، Lunafy) — فقط ارفع النسخة الجاهزة واضغط Start.',
                  'Top 4 always-on free panels (Wispbyte, SillyDev, KataBump, Lunafy) — upload the Ready ZIP and hit Start.'
                )}
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-400">
              <span>{t('افتح دليل الاستضافة والمولّد', 'Open Hosting Guide')}</span>
              <ArrowIcon className="h-4 w-4" />
            </div>
          </Link>
        </div>

        <SuggestionBox />
      </section>
    </div>
  );
}
