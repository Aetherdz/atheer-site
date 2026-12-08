import { useEffect, useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  Download,
  ExternalLink,
  FileArchive,
  FolderUp,
  HardDrive,
  KeyRound,
  Link2,
  Mail,
  Maximize2,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
  X,
} from 'lucide-react';
import { CopyBlock } from './CopyBlock';
import { ALTARE } from '../data/altare';
import { ALTARE_VPS } from '../data/hosting';
import { LINKS } from '../data/links';
import { useLang } from '../contexts/LangContext';

type Shot = { src: string; alt: string; width: number; height: number; caption?: string };

/* ───────────────────────────── small pieces ───────────────────────────── */

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="mx-0.5 inline-flex min-w-[26px] items-center justify-center rounded-md border border-slate-600 bg-[#0F1725] px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-100 shadow-[0_1px_0_rgba(255,255,255,0.08)]">
      {children}
    </kbd>
  );
}

function Note({
  tone = 'info',
  title,
  children,
}: {
  tone?: 'info' | 'warn' | 'ok';
  title?: string;
  children: ReactNode;
}) {
  const styles = {
    info: {
      box: 'border-[#00E5FF]/30 bg-[#00E5FF]/[0.05]',
      icon: 'text-[#00E5FF]',
      head: 'text-[#00E5FF]',
      Icon: ShieldCheck,
    },
    warn: {
      box: 'border-amber-500/35 bg-amber-500/10',
      icon: 'text-amber-400',
      head: 'text-amber-300',
      Icon: AlertTriangle,
    },
    ok: {
      box: 'border-emerald-500/35 bg-emerald-500/10',
      icon: 'text-emerald-400',
      head: 'text-emerald-300',
      Icon: CheckCircle2,
    },
  }[tone];

  return (
    <div className={`flex items-start gap-3 rounded-xl border p-3.5 sm:p-4 ${styles.box}`}>
      <styles.Icon className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${styles.icon}`} />
      <div className="min-w-0 text-[13px] leading-relaxed text-slate-200 sm:text-sm">
        {title && <span className={`mb-1 block font-bold ${styles.head}`}>{title}</span>}
        {children}
      </div>
    </div>
  );
}

function Shot({
  shot,
  onZoom,
  className = '',
}: {
  shot: Shot;
  onZoom: (s: Shot) => void;
  className?: string;
}) {
  const { t } = useLang();
  return (
    <figure
      className={`group keep-dark overflow-hidden rounded-xl border border-slate-800/90 bg-[#05080F] ${className}`}
    >
      <button
        type="button"
        onClick={() => onZoom(shot)}
        className="relative block w-full cursor-zoom-in"
        aria-label={t('تكبير الصورة', 'Enlarge image')}
      >
        <img
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading="lazy"
          decoding="async"
          className="block w-full transition-transform duration-[600ms] ease-out group-hover:scale-[1.02]"
        />
        <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-lg border border-slate-600/70 bg-[#05080F]/85 px-2 py-1 text-[10px] font-semibold text-slate-300 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
          <Maximize2 className="h-3 w-3" />
          {t('تكبير', 'Zoom')}
        </span>
      </button>
      {shot.caption && (
        <figcaption className="border-t border-slate-800/80 px-3.5 py-2 text-[11px] leading-relaxed text-slate-400">
          {shot.caption}
        </figcaption>
      )}
    </figure>
  );
}

function StepCard({
  n,
  title,
  subtitle,
  icon: Icon,
  open,
  onToggle,
  children,
}: {
  n: number;
  title: string;
  subtitle: string;
  icon: typeof Mail;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <li id={`altare-step-${n}`} className="scroll-mt-32">
      <article
        className={`overflow-hidden rounded-2xl border bg-[#0B111C] transition-colors ${
          open ? 'border-[#00E5FF]/40' : 'border-slate-800/90 hover:border-slate-700'
        }`}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`altare-step-body-${n}`}
          className="flex w-full cursor-pointer items-start gap-3.5 p-4 text-start sm:gap-4 sm:p-5"
        >
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-mono text-[13px] font-bold transition-colors ${
              open
                ? 'border-[#00E5FF]/50 bg-[#00E5FF]/12 text-[#00E5FF]'
                : 'border-slate-700 bg-[#070B12] text-slate-400'
            }`}
          >
            {String(n).padStart(2, '0')}
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-2">
              <Icon className={`h-4 w-4 shrink-0 ${open ? 'text-[#00E5FF]' : 'text-slate-500'}`} />
              <span className="font-display text-[15px] font-extrabold leading-tight text-white sm:text-lg">
                {title}
              </span>
            </span>
            <span className="mt-1 block text-xs leading-relaxed text-slate-400 sm:text-[13px]">
              {subtitle}
            </span>
          </span>
          <ChevronDown
            className={`mt-1 h-4 w-4 shrink-0 transition-transform ${
              open ? 'rotate-180 text-[#00E5FF]' : 'text-slate-500'
            }`}
          />
        </button>

        {open && (
          <div id={`altare-step-body-${n}`} className="space-y-4 border-t border-slate-800/80 p-4 sm:p-5">
            {children}
          </div>
        )}
      </article>
    </li>
  );
}

/* ───────────────────────────── main section ───────────────────────────── */

export function AltareGuide() {
  const { t } = useLang();
  const [open, setOpen] = useState<number[]>([1]);
  const [zoom, setZoom] = useState<Shot | null>(null);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoom(null);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [zoom]);

  const toggle = (n: number) =>
    setOpen((prev) => (prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n]));

  const jump = (n: number) => {
    setOpen((prev) => (prev.includes(n) ? prev : [...prev, n]));
    window.setTimeout(() => {
      document.getElementById(`altare-step-${n}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const steps = [
    { n: 1, ar: 'الحساب وربط Discord', en: 'Account and Discord', icon: Mail },
    { n: 2, ar: 'إنشاء التطبيق', en: 'Create the app', icon: Server },
    { n: 3, ar: 'أمر SSH أو Console', en: 'SSH or Console', icon: KeyRound },
    { n: 4, ar: 'الاتصال بالسيرفر', en: 'Connect', icon: Smartphone },
    { n: 5, ar: 'Node 22 و tmux', en: 'Node 22 and tmux', icon: Terminal },
  ];

  const shots: Record<string, Shot> = {
    account: {
      src: '/guides/altare-step-1.svg',
      alt: t(
        'رسم يوضح تسجيل الدخول إلى Altare.gg بحساب Gmail ثم ربط Discord',
        'Diagram showing the Altare.gg sign-in with Google and the Discord link step'
      ),
      width: 800,
      height: 500,
      caption: t(
        'تسجيل الدخول بحساب Gmail ثم ربط Discord يفعّل السيرفر المجاني.',
        'A Gmail sign-in followed by a Discord link unlocks the free server.'
      ),
    },
    createForm: {
      src: '/guides/altare-step-2.svg',
      alt: t(
        'نموذج إنشاء تطبيق مع اختيار Ubuntu 24.04 وكلمة مرور root وأمر SSH',
        'Create app panel with Ubuntu 24.04 selected, a root password and the SSH command'
      ),
      width: 800,
      height: 500,
      caption: t(
        'الاسم ثم صورة Ubuntu 24.04 ثم كلمة مرور root قوية.',
        'Name it, pick the Ubuntu 24.04 image, then set a strong root password.'
      ),
    },
    apps: {
      src: '/guides/altare-apps.png',
      alt: t(
        'لوحة Apps في Altare.gg مع 4 GiB ذاكرة و125% معالج و15 GiB قرص وزر Create app',
        'The Altare.gg Apps dashboard with 4 GiB memory, 125% CPU, 15 GiB disk and the Create app button'
      ),
      width: 1366,
      height: 624,
      caption: t(
        'لوحة Apps الحقيقية: 4 GiB ذاكرة، 125% معالج، 15 GiB قرص، وتطبيق واحد مجاني.',
        'The real Apps dashboard: 4 GiB memory, 125% CPU, 15 GiB disk and one free app slot.'
      ),
    },
    overview: {
      src: '/guides/altare-overview.png',
      alt: t(
        'صفحة Overview في Altare.gg مع زر Open console وصندوق SSH command',
        'The Altare.gg Overview page with the Open console button and the SSH command box'
      ),
      width: 1366,
      height: 621,
      caption: t(
        'صفحة Overview الحقيقية: زر Open console وأمر SSH جاهز للنسخ.',
        'The real Overview page: the Open console button and a ready-to-copy SSH command.'
      ),
    },
    console: {
      src: '/guides/altare-console.png',
      alt: t(
        'صفحة Console في Altare.gg تعرض شل root@sandbox داخل المتصفح',
        'The Altare.gg Console page showing a root@sandbox shell inside the browser'
      ),
      width: 1362,
      height: 624,
      caption: t(
        'صفحة Console: شل root@sandbox يعمل داخل المتصفح بدون أي تطبيق.',
        'The Console page: a root@sandbox shell running inside the browser with no app.'
      ),
    },
    connect: {
      src: '/guides/altare-step-3.svg',
      alt: t(
        'مقارنة بين الاتصال عبر Termux من الهاتف والاتصال عبر Console من المتصفح',
        'Side by side: SSH from Termux on a phone versus the browser console'
      ),
      width: 800,
      height: 500,
      caption: t(
        'طريقتان لنفس الشل: Termux على الهاتف أو Console من المتصفح.',
        'Two doors to the same shell: Termux on the phone or the browser console.'
      ),
    },
    install: {
      src: '/guides/altare-step-4.svg',
      alt: t(
        'نافذة طرفية تثبت Node 22 وحزمة أثير ثم تشغل جلسة tmux دائمة',
        'A terminal installing Node 22, the Atheer bundle and a persistent tmux session'
      ),
      width: 800,
      height: 500,
      caption: t(
        'الأوامر الثلاثة كاملة: Node 22 ثم تثبيت أثير ثم جلسة tmux دائمة.',
        'The full three-step run: Node 22, the Atheer installer, then a persistent tmux session.'
      ),
    },
  };

  return (
    <section id="altare" className="mb-12 scroll-mt-24">
      {/* ── Featured VPS card ── */}
      <div className="relative overflow-hidden rounded-3xl border border-[#00E5FF]/30 bg-[#0B111C]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[#00E5FF]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-emerald-500/[0.07] blur-3xl"
        />

        <div className="relative grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.35fr_1fr] lg:gap-8 lg:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-3 py-1 text-[11px] font-bold text-[#00E5FF]">
                <ShieldCheck className="h-3.5 w-3.5" />
                {t('موصى به — الخيار الأول', 'Recommended - first choice')}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-300">
                {t('سيرفر حقيقي 24/7', 'Real 24/7 server')}
              </span>
            </div>

            <h2 className="mt-4 font-display text-2xl font-black leading-tight text-white sm:text-3xl">
              {t(
                'سيرفر Ubuntu 24.04 دائم التشغيل على Altare.gg',
                'An always-on Ubuntu 24.04 server on Altare.gg'
              )}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
              {t(
                'بدل لوحة تحكم محدودة، احصل على سيرفر Ubuntu 24.04 كامل بصلاحيات root. مجاني بعد تسجيل الدخول بحساب Gmail وربط Discord، ويعمل 24/7 بدون تجديد يدوي ولا بطاقة بنكية.',
                'Instead of a limited panel you get a full Ubuntu 24.04 server with root access. It is free after a Gmail sign-in and a Discord link, and it stays on 24/7 with no manual renewal and no bank card.'
              )}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#070B12] px-2.5 py-1.5 text-slate-300">
                <Mail className="h-3.5 w-3.5 text-[#00E5FF]" />
                {t('دخول بـ Gmail', 'Gmail sign-in')}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#070B12] px-2.5 py-1.5 text-slate-300">
                <Link2 className="h-3.5 w-3.5 text-indigo-400" />
                {t('ربط Discord', 'Discord link')}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#070B12] px-2.5 py-1.5 text-slate-300">
                <KeyRound className="h-3.5 w-3.5 text-emerald-400" />
                {t('صلاحيات root كاملة', 'Full root access')}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={ALTARE.consoleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#00E5FF] px-5 py-2.5 text-sm font-extrabold text-[#05080F] transition-colors hover:bg-[#3AEBFF]"
              >
                <span>{t('افتح console.altare.gg', 'Open console.altare.gg')}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => jump(1)}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-[#070B12] px-5 py-2.5 text-sm font-bold text-slate-200 transition-colors hover:border-[#00E5FF]/50 hover:text-white"
              >
                <span>{t('ابدأ من الخطوة الأولى', 'Start at step one')}</span>
                <ArrowRight className="h-4 w-4 rotate-180 rtl:rotate-0" />
              </button>
            </div>
          </div>

          {/* spec panel */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#070B12] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-slate-500">
                {t('مواصفات الخطة المجانية', 'FREE PLAN SPECS')}
              </span>
              <span className="rounded-md border border-emerald-500/35 bg-emerald-500/12 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                {t('بدون بطاقة', 'NO CARD')}
              </span>
            </div>

            <dl className="mt-3 grid grid-cols-2 gap-2.5">
              {[
                { icon: Cpu, label: t('الذاكرة', 'Memory'), value: ALTARE_VPS.ram },
                { icon: Cpu, label: t('المعالج', 'CPU'), value: ALTARE_VPS.cpu },
                { icon: HardDrive, label: t('القرص', 'Disk'), value: ALTARE_VPS.storage },
                { icon: Server, label: t('تطبيق مجاني', 'Free apps'), value: '1 / 1' },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-slate-800/80 bg-[#0B111C] px-3 py-2.5"
                >
                  <dt className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500">
                    <spec.icon className="h-3 w-3" />
                    {spec.label}
                  </dt>
                  <dd className="mt-1 font-mono text-[13px] font-bold text-[#00E5FF]" dir="ltr">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-3 flex items-center gap-2 rounded-xl border border-slate-800/80 bg-[#0B111C] px-3 py-2.5">
              <Terminal className="h-4 w-4 shrink-0 text-emerald-400" />
              <span className="text-[11px] leading-relaxed text-slate-300" dir="ltr">
                Ubuntu 24.04 LTS · root · Node 22
              </span>
            </div>

            <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-slate-400">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00E5FF]" />
              {t(
                'الوقت المتوقع من الصفر حتى تشغيل البوت: 10 إلى 15 دقيقة.',
                'Expected time from zero to a running bot: 10 to 15 minutes.'
              )}
            </p>
          </div>
        </div>
      </div>

      {/* ── Guide header + step rail ── */}
      <div className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-black text-white sm:text-2xl">
              {t('الدليل المصوّر خطوة بخطوة', 'The illustrated step-by-step guide')}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {t(
                'خمس خطوات، كل أمر جاهز للنسخ بضغطة واحدة، وكل شاشة موضّحة بصورة.',
                'Five steps, every command one tap from the clipboard, every screen shown.'
              )}
            </p>
          </div>
          <span className="font-mono text-[10px] tracking-[0.14em] text-slate-500">
            {t('UBUNTU 24.04', 'UBUNTU 24.04')}
          </span>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {steps.map((step) => {
            const isOpen = open.includes(step.n);
            return (
              <button
                key={step.n}
                type="button"
                onClick={() => jump(step.n)}
                className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                  isOpen
                    ? 'border-[#00E5FF]/45 bg-[#00E5FF]/10 text-[#00E5FF]'
                    : 'border-slate-800 bg-[#0B111C] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <span className="font-mono text-[10px] opacity-70">{String(step.n).padStart(2, '0')}</span>
                {t(step.ar, step.en)}
              </button>
            );
          })}
        </div>
      </div>

      <ol className="mt-4 space-y-3">
        {/* ── STEP 1 ── */}
        <StepCard
          n={1}
          title={t('أنشئ حسابك بحساب Gmail واربط Discord', 'Create your account with Gmail and link Discord')}
          subtitle={t(
            'دقيقة واحدة، بدون بطاقة بنكية، وبفتح السيرفر المجاني.',
            'One minute, no bank card, and the free server unlocks.'
          )}
          icon={Mail}
          open={open.includes(1)}
          onToggle={() => toggle(1)}
        >
          <ol className="space-y-2.5 text-[13px] leading-relaxed text-slate-300 sm:text-sm">
            <li className="flex gap-2.5">
              <span className="mt-0.5 font-mono text-[11px] text-[#00E5FF]">1.</span>
              <span>
                {t('افتح ', 'Open ')}
                <a
                  href={ALTARE.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#00E5FF] underline underline-offset-4"
                  dir="ltr"
                >
                  console.altare.gg/register
                </a>
                {t(
                  ' (أو altare.gg) واضغط زر الدخول بحساب Google مستخدماً بريد Gmail الخاص بك.',
                  ' (or altare.gg) and press the Google sign-in button with your Gmail address.'
                )}
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-0.5 font-mono text-[11px] text-[#00E5FF]">2.</span>
              <span>
                {t(
                  'بعد الدخول افتح لوحة التحكم واضغط ربط حساب Discord. الربط خطوة إلزامية لتفعيل الخطة المجانية.',
                  'Once inside, open the dashboard and connect your Discord account. This link is required to unlock the free plan.'
                )}
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-0.5 font-mono text-[11px] text-[#00E5FF]">3.</span>
              <span>
                {t(
                  'ستحصل مباشرة على تطبيق مجاني واحد بمواصفات 4 GiB ذاكرة و125% معالج و15 GiB قرص.',
                  'You immediately get one free app with 4 GiB of memory, 125% CPU and 15 GiB of disk.'
                )}
              </span>
            </li>
          </ol>

          <Shot shot={shots.account} onZoom={setZoom} />

          <Note tone="info">
            {t(
              'استخدم بريد Gmail حقيقياً: كود التحقق يصل إليه، ولا يمكن استرجاع الحساب بدونه.',
              'Use a real Gmail address: the verification code goes there and the account cannot be recovered without it.'
            )}
          </Note>
        </StepCard>

        {/* ── STEP 2 ── */}
        <StepCard
          n={2}
          title={t('أنشئ تطبيق Sandbox على صورة Ubuntu 24.04', 'Create a Sandbox app on the Ubuntu 24.04 image')}
          subtitle={t(
            'Apps ثم + Create app ثم Sandbox ثم Ubuntu 24.04 ثم كلمة مرور root.',
            'Apps, then + Create app, then Sandbox, then Ubuntu 24.04, then a root password.'
          )}
          icon={Server}
          open={open.includes(2)}
          onToggle={() => toggle(2)}
        >
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-slate-300">
            {[
              t('Apps', 'Apps'),
              t('+ Create app', '+ Create app'),
              t('Software', 'Software'),
              t('Sandboxes', 'Sandboxes'),
              t('Ubuntu 24.04', 'Ubuntu 24.04'),
              t('كلمة المرور', 'Password'),
            ].map((label, i, arr) => (
              <span key={label} className="flex items-center gap-1.5">
                <span
                  className={`rounded-lg border px-2 py-1 ${
                    i === 0
                      ? 'border-[#00E5FF]/40 bg-[#00E5FF]/10 text-[#00E5FF]'
                      : i === 1
                        ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                        : 'border-slate-800 bg-[#070B12] text-slate-300'
                  }`}
                  dir="ltr"
                >
                  {label}
                </span>
                {i < arr.length - 1 && <ArrowRight className="h-3 w-3 shrink-0 text-slate-600" />}
              </span>
            ))}
          </div>

          <ol className="space-y-2.5 text-[13px] leading-relaxed text-slate-300 sm:text-sm">
            <li className="flex gap-2.5">
              <span className="mt-0.5 font-mono text-[11px] text-[#00E5FF]">1.</span>
              <span>
                {t('من الشريط العلوي افتح ', 'From the top bar open ')}
                <strong className="text-white">Apps</strong>
                {t(' ثم اضغط الزر البرتقالي ', ' then press the orange ')}
                <strong className="text-amber-300" dir="ltr">
                  + Create app
                </strong>
                {t('.', ' button.')}
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-0.5 font-mono text-[11px] text-[#00E5FF]">2.</span>
              <span>
                {t('اكتب اسماً بسيطاً مثل ', 'Give it a simple name such as ')}
                <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-white">
                  sandbox
                </code>
                {t(', ثم من قائمة ', ', then from the ')}
                <strong className="text-white">Software</strong>
                {t(' اختر ', ' list choose ')}
                <strong className="text-white">Sandboxes</strong>
                {t('.', '.')}
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-0.5 font-mono text-[11px] text-[#00E5FF]">3.</span>
              <span>
                {t('اختر صورة ', 'Pick the ')}
                <strong className="text-white" dir="ltr">
                  Ubuntu 24.04 LTS
                </strong>
                {t(' — هي الصورة الموصى بها.', ' image - it is the recommended one.')}
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-0.5 font-mono text-[11px] text-[#00E5FF]">4.</span>
              <span>
                {t(
                  'اكتب كلمة مرور قوية للـ root (12 حرفاً أو أكثر مع أرقام ورموز) واحفظها في مكان آمن. هذه الكلمة تفتح سيرفرك بالكامل.',
                  'Set a strong root password (12 characters or more with digits and symbols) and keep it somewhere safe. This password opens your whole server.'
                )}
              </span>
            </li>
          </ol>

          <div className="grid gap-3 lg:grid-cols-2">
            <Shot shot={shots.apps} onZoom={setZoom} />
            <Shot shot={shots.createForm} onZoom={setZoom} />
          </div>

          <Note tone="warn" title={t('احفظ كلمة المرور', 'Save the password')}>
            {t(
              'لا يمكن استرجاع كلمة مرور root من لوحة Altare. إن نسيتها فالحل الوحيد إعادة إنشاء التطبيق من الصفر.',
              'A root password cannot be recovered from the Altare panel. If you lose it, the only fix is recreating the app from scratch.'
            )}
          </Note>

          <Note tone="info" title={t('إن كانت المنطقة ممتلئة', 'If the region is full')}>
            {t(
              'قد تظهر رسالة أن المنطقة (مثل Singapore) ممتلئة أو أن اللوحة مشغولة. انتظر بضع ثوانٍ ثم أعد المحاولة، أو اختر منطقة أخرى متاحة مثل Amsterdam أو Frankfurt. كل المناطق تعطي نفس المواصفات.',
              'A region such as Singapore may be temporarily full or the panel may say it is busy. Wait a few seconds and try again, or pick another available region such as Amsterdam or Frankfurt. Every region gives the same specs.'
            )}
          </Note>
        </StepCard>

        {/* ── STEP 3 ── */}
        <StepCard
          n={3}
          title={t('من صفحة Overview: انسخ أمر SSH أو افتح Console', 'On the Overview page: copy the SSH command or open Console')}
          subtitle={t(
            'كل ما تحتاجه للدخول موجود في صفحة واحدة.',
            'Everything you need to get in lives on one page.'
          )}
          icon={KeyRound}
          open={open.includes(3)}
          onToggle={() => toggle(3)}
        >
          <Shot shot={shots.overview} onZoom={setZoom} />

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800/90 bg-[#070B12] p-4">
              <div className="flex items-center gap-2 text-[13px] font-bold text-white">
                <KeyRound className="h-4 w-4 text-[#00E5FF]" />
                {t('الطريقة الأولى: SSH', 'Option one: SSH')}
              </div>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-300">
                {t(
                  'مرّر إلى بطاقة Connect وانسخ قيمة SSH command كاملة. هذا السطر يحتوي على عنوان سيرفرك ورقم المنفذ.',
                  'Scroll to the Connect card and copy the whole SSH command value. That line holds your server address and port.'
                )}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800/90 bg-[#070B12] p-4">
              <div className="flex items-center gap-2 text-[13px] font-bold text-white">
                <Terminal className="h-4 w-4 text-emerald-400" />
                {t('الطريقة الثانية: Console', 'Option two: Console')}
              </div>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-300">
                {t(
                  'اضغط زر Open console في أعلى الصفحة ليفتح شل root@sandbox داخل المتصفح مباشرة.',
                  'Press the Open console button at the top of the page to open a root@sandbox shell right inside the browser.'
                )}
              </p>
            </div>
          </div>

          <CopyBlock
            label={t(
              'شكل الأمر — استبدل العنوان والمنفذ بقيمك من صفحة Overview',
              'Command shape - replace the host and port with the values from your Overview page'
            )}
            code={ALTARE.sshExample}
            multiline
          />

          <Note tone="info">
            {t(
              'لا تنسخ الشكل أعلاه حرفياً: انسخ السطر من لوحة Altare نفسها لأن كل سيرفر له عنوان ومنفذ مختلفان.',
              'Do not copy the shape above literally: copy the line from your own Altare panel, because every server has a different host and port.'
            )}
          </Note>
        </StepCard>

        {/* ── STEP 4 ── */}
        <StepCard
          n={4}
          title={t('اتصل من Termux على الهاتف أو من Console في المتصفح', 'Connect from Termux on your phone or from the browser Console')}
          subtitle={t(
            'طريقتان لنفس الشل: واحدة من الهاتف وواحدة بدون أي تطبيق.',
            'Two doors to the same shell: one from the phone, one with no app at all.'
          )}
          icon={Smartphone}
          open={open.includes(4)}
          onToggle={() => toggle(4)}
        >
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Option A */}
            <div className="space-y-3 rounded-xl border border-slate-800/90 bg-[#070B12] p-4">
              <div className="flex items-center gap-2">
                <span className="rounded-md border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#00E5FF]">
                  A
                </span>
                <span className="text-[13px] font-bold text-white">
                  {t('من الهاتف عبر Termux', 'From the phone with Termux')}
                </span>
              </div>

              <p className="text-[12.5px] leading-relaxed text-slate-300">
                {t(
                  'ثبّت عميل SSH مرة واحدة فقط داخل Termux، ثم الصق أمر سيرفرك:',
                  'Install the SSH client once inside Termux, then paste your server command:'
                )}
              </p>
              <CopyBlock label={t('تثبيت SSH في Termux (مرة واحدة)', 'Install SSH in Termux (once)')} code={ALTARE.commands.termuxSsh} compact />
              <CopyBlock
                label={t('أمر سيرفرك من صفحة Overview', 'Your server command from Overview')}
                code={ALTARE.sshExample}
                compact
                accent="emerald"
              />

              <ul className="space-y-1.5 text-[12px] leading-relaxed text-slate-400">
                <li>
                  {t('اكتب ', 'Type ')}
                  <code className="rounded bg-slate-800 px-1 py-0.5 font-mono text-[11px] text-white">yes</code>
                  {t(' عند أول سؤال عن بصمة السيرفر.', ' at the first host-fingerprint question.')}
                </li>
                <li>
                  {t(
                    'اكتب كلمة مرور root ثم اضغط Enter. لن تظهر أي حروف أثناء الكتابة وهذا طبيعي.',
                    'Type the root password and press Enter. No characters appear while typing, and that is normal.'
                  )}
                </li>
              </ul>
            </div>

            {/* Option B */}
            <div className="space-y-3 rounded-xl border border-slate-800/90 bg-[#070B12] p-4">
              <div className="flex items-center gap-2">
                <span className="rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                  B
                </span>
                <span className="text-[13px] font-bold text-white">
                  {t('بدون أي تطبيق: Console', 'No app at all: Console')}
                </span>
              </div>
              <p className="text-[12.5px] leading-relaxed text-slate-300">
                {t(
                  'من نفس صفحة Overview اضغط Open console، أو من القائمة الجانبية افتح Console. ستجد مؤشر root@sandbox جاهزاً للأوامر.',
                  'From the same Overview page press Open console, or open Console from the sidebar. A root@sandbox prompt is ready for commands.'
                )}
              </p>
              <Shot shot={shots.console} onZoom={setZoom} />
            </div>
          </div>

          <Note tone="warn" title={t('ملاحظة مهمة عن Console', 'Important note about Console')}>
            {t(
              'أدوات الشاشة الكاملة مثل tmux و nano تحتاج اتصال SSH. الأوامر العادية (apt, curl, node) تعمل في Console مباشرة، لكن لضمان بقاء البوت شغالاً 24/7 استخدم الطريقة A أو استخدم الأمر الجاهز في القسم التالي.',
              'Full-screen tools such as tmux and nano need an SSH connection. Normal commands (apt, curl, node) work directly in Console, but to keep the bot running 24/7 use option A, or the ready command in the section below.'
            )}
          </Note>

          <Shot shot={shots.connect} onZoom={setZoom} />
        </StepCard>

        {/* ── STEP 5 ── */}
        <StepCard
          n={5}
          title={t('جهّز Ubuntu وثبّت Node 22 ثم شغّل أثير داخل tmux', 'Prepare Ubuntu, install Node 22 and run Atheer inside tmux')}
          subtitle={t(
            'أمر تجهيز واحد، ثم تثبيت الحزمة، ثم جلسة دائمة لا تنقطع.',
            'One prep command, then the installer, then a session that never drops.'
          )}
          icon={Terminal}
          open={open.includes(5)}
          onToggle={() => toggle(5)}
        >
          <Note tone="warn" title={t('قبل أن تبدأ: لا تكتب sudo', 'Before you start: never type sudo')}>
            {t(
              'سيرفر Altare يأتي بمستخدم root فقط: لا يوجد sudo، ولا يوجد curl مثبتاً، وإصدار Node الافتراضي في apt قديم. الأمر التالي مثبت ومجرّب ويصلح كل ذلك مرة واحدة.',
              'The Altare server runs as root only: there is no sudo, curl is not installed, and the default Node version in apt is old. The command below is tested and fixes all of that in one go.'
            )}
          </Note>

          <CopyBlock
            label={t('1. تجهيز Ubuntu وتثبيت Node.js 22 (أمر واحد مجرّب)', '1. Prepare Ubuntu and install Node.js 22 (tested one-liner)')}
            code={ALTARE.commands.prep}
            multiline
            accent="emerald"
          />

          <p className="text-[12.5px] leading-relaxed text-slate-400">
            {t('للتأكد أن Node 22 مثبت، اكتب ', 'To confirm Node 22 is installed, run ')}
            <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-white">node -v</code>
            {t(' ويجب أن يظهر ', ' and you should see ')}
            <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-emerald-400">v22.x</code>
            {t('.', '.')}
          </p>

          <CopyBlock
            label={t('2. تثبيت حزمة أثير الجاهزة (بدون npm install)', '2. Install the ready Atheer bundle (no npm install)')}
            code={ALTARE.commands.install}
            multiline
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <CopyBlock label={t('3. ابدأ جلسة دائمة باسم atheer', '3. Start a persistent session named atheer')} code={ALTARE.commands.tmuxNew} compact />
            <CopyBlock label={t('4. شغّل البوت داخل الجلسة', '4. Run the bot inside the session')} code={ALTARE.commands.runBot} compact accent="emerald" />
          </div>

          <ol className="space-y-2 text-[12.5px] leading-relaxed text-slate-300">
            <li className="flex gap-2.5">
              <span className="mt-0.5 font-mono text-[11px] text-[#00E5FF]">1.</span>
              <span>
                {t(
                  'سيسألك البوت عن رقم هاتفك: اكتبه بدون علامة + (مثال 213555000000).',
                  'The bot asks for your phone number: type it without the + sign (for example 213555000000).'
                )}
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-0.5 font-mono text-[11px] text-[#00E5FF]">2.</span>
              <span>
                {t(
                  'ثم يطلب كوداً من 8 خانات بالحروف الإنجليزية: اختر أي كود مثل ATHEER01.',
                  'Then it asks for an 8-character code in English letters: pick anything such as ATHEER01.'
                )}
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-0.5 font-mono text-[11px] text-[#00E5FF]">3.</span>
              <span>
                {t(
                  'افتح واتساب ثم الأجهزة المرتبطة ثم ربط جهاز ثم الربط برقم الهاتف وأدخل نفس الكود.',
                  'Open WhatsApp, then Linked devices, then Link a device, then Link with phone number, and enter the same code.'
                )}
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-0.5 font-mono text-[11px] text-[#00E5FF]">4.</span>
              <span>
                {t('اضغط ', 'Press ')}
                <Kbd>Ctrl</Kbd>+<Kbd>B</Kbd> {t('ثم ', 'then ')} <Kbd>D</Kbd>
                {t(
                  ' للخروج بأمان: يبقى البوت يعمل 24/7 حتى بعد إغلاق الشاشة أو فصل الإنترنت عن هاتفك.',
                  ' to leave safely: the bot keeps running 24/7 even after you close the screen or disconnect your phone.'
                )}
              </span>
            </li>
          </ol>

          <Shot shot={shots.install} onZoom={setZoom} />

          <Note tone="ok" title={t('تم التشغيل', 'You are live')}>
            {t(
              'من الآن البوت يعمل على السيرفر وليس على هاتفك، ويمكنك إغلاق Termux أو حتى إطفاء الهاتف تماماً.',
              'From now on the bot runs on the server, not on your phone, so you can close Termux or even switch the phone off.'
            )}
          </Note>
        </StepCard>
      </ol>

      {/* ── Alternative: no SSH ── */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B111C]">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00E5FF]/35 bg-[#00E5FF]/10 text-[#00E5FF]">
              <FolderUp className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-base font-extrabold text-white sm:text-lg">
                {t(
                  'لا تعرف SSH؟ ارفع الملفات وشغّل من المتصفح فقط',
                  'No SSH? Upload the files and run it from the browser only'
                )}
              </h3>
              <p className="mt-1 text-[12.5px] leading-relaxed text-slate-400">
                {t(
                  'طريقة بديلة كاملة داخل المتصفح: Filesystem للرفع، و Console للتشغيل. لا تحتاج Termux ولا أي تطبيق.',
                  'A complete browser-only path: Filesystem to upload, Console to run. No Termux and no extra app.'
                )}
              </p>
            </div>
          </div>
          <a
            href={LINKS.readyZip}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/12 px-4 py-2 text-[13px] font-bold text-emerald-300 transition-colors hover:bg-emerald-500/20"
          >
            <Download className="h-4 w-4" />
            <span>{t('تحميل الحزمة الجاهزة', 'Download the ready ZIP')}</span>
          </a>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          <ol className="space-y-2.5 text-[13px] leading-relaxed text-slate-300">
            <li className="flex gap-2.5">
              <span className="mt-0.5 font-mono text-[11px] text-[#00E5FF]">1.</span>
              <span>
                {t('حمّل ملف ', 'Download the ')}
                <strong className="text-white" dir="ltr">
                  atheer-bot-ready.zip
                </strong>
                {t(
                  ' من زر التحميل أعلى الموقع إلى هاتفك أو حاسوبك.',
                  ' file from the download button on this site to your phone or computer.'
                )}
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-0.5 font-mono text-[11px] text-[#00E5FF]">2.</span>
              <span>
                {t('من القائمة الجانبية في Altare افتح ', 'In the Altare sidebar open ')}
                <strong className="text-white">Filesystem</strong>
                {t(' (أسفل Analytics) ثم اضغط ', ' (right below Analytics), press ')}
                <strong className="text-white">Upload</strong>
                {t(' وارفع الملف إلى المجلد ', ' and upload the file into ')}
                <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-white" dir="ltr">
                  /root
                </code>
                {t('.', '.')}
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-0.5 font-mono text-[11px] text-[#00E5FF]">3.</span>
              <span>
                {t('افتح ', 'Open ')}
                <strong className="text-white">Console</strong>
                {t(' من نفس القائمة، ثم شغّل أمر التجهيز:', ' from the same sidebar, then run the prep command:')}
              </span>
            </li>
          </ol>

          <CopyBlock
            label={t('أمر التجهيز (نفس الأمر المجرّب)', 'Prep command (the same tested line)')}
            code={ALTARE.commands.prep}
            multiline
          />

          <div className="flex items-start gap-2 text-[12.5px] leading-relaxed text-slate-300">
            <FileArchive className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <span>
              {t('ثم فك الضغط وشغّل البوت في جلسة دائمة بأمر واحد:', 'Then unpack and run the bot in a persistent session with one command:')}
            </span>
          </div>
          <CopyBlock
            label={t('فك الضغط + التشغيل الدائم', 'Unpack + run detached')}
            code={ALTARE.commands.unzipAndRun}
            multiline
            accent="emerald"
          />

          <Note tone="info" title={t('الأسهل من كل ذلك', 'The easiest of all')}>
            {t('يمكنك تجاهل الرفع تماماً ولصق هذا الأمر داخل ', 'You can skip the upload entirely and paste this line into ')}
            <strong className="text-white">Console</strong>
            {t(' مباشرة: سينزّل البوت ويثبّت مكتباته تلقائياً.', ' instead: it downloads the bot and installs its modules for you.')}
            <div className="mt-2.5">
              <CopyBlock code={ALTARE.commands.install} compact />
            </div>
          </Note>

          <p className="text-[11.5px] leading-relaxed text-slate-500">
            {t(
              'إن ظهرت رسالة تفيد بأنك داخل جلسة tmux بالفعل، اضغط Ctrl+B ثم D أولاً ثم أعد الأمر.',
              'If it says you are already inside a tmux session, press Ctrl+B then D first, then run the command again.'
            )}
          </p>
        </div>
      </div>

      {/* ── Daily control bar ── */}
      <div className="mt-8 rounded-2xl border border-slate-800/90 bg-[#0B111C] p-4 sm:p-5">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-[#00E5FF]" />
            <h3 className="font-display text-base font-extrabold text-white sm:text-lg">
              {t('لوحة التحكم اليومية', 'Daily control bar')}
            </h3>
          </div>
          <span className="font-mono text-[10px] tracking-[0.14em] text-slate-500">
            {t('احفظ هذه الأوامر', 'KEEP THESE HANDY')}
          </span>
        </div>

        <div className="grid gap-3 lg:grid-cols-2">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold text-slate-400">
              {t('إعادة فتح شاشة البوت في أي وقت', 'Reopen the bot screen at any time')}
            </p>
            <CopyBlock code={ALTARE.commands.attach} compact />
          </div>
          <div className="space-y-2">
            <p className="text-[11px] font-semibold text-slate-400">
              {t('إيقاف البوت نهائياً', 'Stop the bot completely')}
            </p>
            <CopyBlock code={ALTARE.commands.kill} compact />
          </div>
        </div>

        <div className="mt-3 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] p-3.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/35 bg-emerald-500/12 text-emerald-400">
            <Camera className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="text-[12px] font-bold text-white">
              {t('نسخة احتياطية بضغطة واحدة', 'One-click snapshot backup')}
            </div>
            <p className="mt-1 text-[12px] leading-relaxed text-slate-400">
              {t(
                'بعد نجاح ربط البوت، افتح تبويب Snapshots من القائمة الجانبية في Altare واحفظ نسخة. لو تعطّل السيرفر أو أخطأت في أمر لاحقاً، ترجع كل شيء كما كان بضغطة واحدة.',
                'Once the bot is paired, open the Snapshots tab in the Altare sidebar and save a snapshot. If the server breaks or you run a wrong command later, one click restores everything.'
              )}
            </p>
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800/80 bg-[#070B12] p-3.5">
            <div className="flex items-center gap-2 text-[12px] font-bold text-white">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
              {t('إصلاح جلسة معطوبة', 'Fix a broken session')}
            </div>
            <p className="mt-1.5 text-[12px] leading-relaxed text-slate-400">
              {t('داخل ', 'Inside ')}
              <code className="rounded bg-slate-800 px-1 py-0.5 font-mono text-[11px] text-white" dir="ltr">
                tmux attach -t atheer
              </code>
              {t(' اكتب ', ' type ')}
              <code className="rounded bg-slate-800 px-1 py-0.5 font-mono text-[11px] text-emerald-400">2</code>
              {t(
                ' ثم Enter لمسح الجلسة وإعادة الربط فوراً.',
                ' then Enter to wipe the session and re-pair immediately.'
              )}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800/80 bg-[#070B12] p-3.5">
            <div className="flex items-center gap-2 text-[12px] font-bold text-white">
              <Smartphone className="h-3.5 w-3.5 text-emerald-400" />
              {t('تحديث من واتساب', 'Update from WhatsApp')}
            </div>
            <p className="mt-1.5 text-[12px] leading-relaxed text-slate-400">
              {t('أرسل ', 'Send ')}
              <code className="rounded bg-slate-800 px-1 py-0.5 font-mono text-[11px] text-white" dir="rtl">
                .تحديث
              </code>
              {t(' في أي محادثة ثم اضغط زر ', ' in any chat, then tap ')}
              <strong className="text-emerald-300">{t('تحديث الآن', 'Update now')}</strong>
              {t('.', '.')}
            </p>
          </div>
        </div>
      </div>

      {/* ── lightbox ── */}
      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t('صورة مكبّرة', 'Enlarged screenshot')}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#02050A]/92 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setZoom(null)}
        >
          <button
            type="button"
            onClick={() => setZoom(null)}
            className="absolute right-3 top-3 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-600 bg-[#0B111C] text-slate-200 transition-colors hover:text-white sm:right-5 sm:top-5"
            aria-label={t('إغلاق', 'Close')}
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={zoom.src}
            alt={zoom.alt}
            width={zoom.width}
            height={zoom.height}
            className="max-h-[88dvh] w-auto max-w-full rounded-xl border border-slate-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
