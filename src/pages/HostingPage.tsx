import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  HardDrive,
  RefreshCw,
  Server,
  ShieldAlert,
} from 'lucide-react';
import { AltareGuide } from '../components/AltareGuide';
import { ConfigGenerator } from '../components/ConfigGenerator';
import { useLang } from '../contexts/LangContext';
import { HOSTING_PROVIDERS, type HostingProvider, type Localized } from '../data/hosting';
import { useLatestRelease } from '../hooks/useLatestRelease';

export function HostingPage() {
  const [activeHostId, setActiveHostId] = useState<HostingProvider['id']>('wispbyte');
  const release = useLatestRelease();
  const { lang, t } = useLang();
  const L = (value: Localized) => (lang === 'en' ? value.en : value.ar);

  const activeHost =
    HOSTING_PROVIDERS.find((h) => h.id === activeHostId) ?? HOSTING_PROVIDERS[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Page Header */}
      <header className="mb-10 border-b border-slate-800/80 pb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
          <Server className="h-3.5 w-3.5" />
          <span>
            {t(
              'استضافات مجرّبة 2026 — بدون بطاقة وبدون أوراكل',
              'Tested hosting 2026 - no card, no Oracle'
            )}
          </span>
        </div>
        <h1 className="font-display text-3xl font-black text-white sm:text-4xl">
          {t(
            'تشغيل بوت أثير 24/7 على استضافة لا تنام',
            'Run Atheer 24/7 on hosting that never sleeps'
          )}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {t(
            'لأن أثير يعمل بـ 6 مكتبات فقط وبحجم 114 KB، يشتغل بسلاسة على أي سيرفر. في الأعلى سيرفر Ubuntu 24.04 كامل مجاني من Altare.gg، وتحته أفضل 4 لوحات تحكم مجانية للمبتدئين (ارفع ZIP واضغط Start بدون أوامر معقدة).',
            'Because Atheer uses only 6 modules and weighs 114 KB, it runs smoothly on any server. At the top sits a full free Ubuntu 24.04 server from Altare.gg, and below it are the four best free beginner panels (upload a ZIP and press Start, no complicated commands).'
          )}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href="#altare"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#00E5FF]/45 bg-[#00E5FF]/10 px-4 py-2.5 text-sm font-bold text-[#00E5FF] transition-colors hover:bg-[#00E5FF]/20"
          >
            <Server className="h-4 w-4" />
            <span>{t('دليل Altare.gg المصوّر', 'The Altare.gg illustrated guide')}</span>
          </a>
          <a
            href={release.readyZipUrl}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#00E5FF] px-4 py-2.5 text-sm font-extrabold text-[#05080F] transition-colors hover:bg-[#3AEBFF]"
          >
            <Download className="h-4 w-4" />
            <span>
              {t(
                `تحميل النسخة الجاهزة (${release.readySizeMB}MB — بدون npm install)`,
                `Ready bundle (${release.readySizeMB}MB - no npm install)`
              )}
            </span>
          </a>
          <a
            href={release.zipUrl}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/12 px-4 py-2.5 text-sm font-bold text-emerald-300 transition-colors hover:bg-emerald-500/20"
          >
            <Download className="h-4 w-4" />
            <span>{t(`النسخة الخفيفة (${release.sizeKB}KB)`, `Light bundle (${release.sizeKB}KB)`)}</span>
          </a>
          <a
            href="#config-generator"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-[#0B111C] px-4 py-2.5 text-sm font-bold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
          >
            <span>{t('انتقل مباشرة لمولّد config.js', 'Jump to the config.js generator')}</span>
          </a>
        </div>
      </header>

      {/* ── Featured: Altare.gg Ubuntu 24.04 VPS + illustrated guide ── */}
      <AltareGuide />

      {/* ── Comparison Table (free panels) ── */}
      <section className="mb-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-black text-white sm:text-2xl">
            {t(
              'مقارنة سريعة بين أفضل 4 لوحات مجانية (Always-On)',
              'Quick comparison of the four free Always-On panels'
            )}
          </h2>
          <span className="hidden font-mono text-xs text-slate-500 sm:inline">
            NO CREDIT CARD · NO ORACLE
          </span>
        </div>

        {/* Mobile Native Stacked Cards (Zero clipping on phones) */}
        <div className="grid grid-cols-1 gap-3 md:hidden">
          {HOSTING_PROVIDERS.map((host) => {
            const selected = host.id === activeHostId;
            return (
              <div
                key={host.id}
                onClick={() => setActiveHostId(host.id)}
                className={`cursor-pointer rounded-2xl border p-4 transition-colors ${
                  selected
                    ? 'border-[#00E5FF]/50 bg-[#00E5FF]/[0.06]'
                    : 'border-slate-800/90 bg-[#0B111C]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-base font-extrabold text-white">{host.name}</span>
                    {host.recommended && (
                      <span className="rounded-md border border-emerald-500/35 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                        {t('موصى به', 'Recommended')}
                      </span>
                    )}
                  </div>
                  <a
                    href={host.dashboardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-[#070B12] px-2.5 py-1 text-xs font-semibold text-[#00E5FF]"
                  >
                    <span>{t('فتح', 'Open')}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg border border-slate-800/80 bg-[#070B12] px-2.5 py-1.5">
                    <span className="block text-[10px] text-slate-500">{t('الذاكرة', 'Memory')}</span>
                    <span className="font-mono font-bold text-[#00E5FF]" dir="ltr">{host.ram}</span>
                  </div>
                  <div className="rounded-lg border border-slate-800/80 bg-[#070B12] px-2.5 py-1.5">
                    <span className="block text-[10px] text-slate-500">{t('التجديد', 'Renewal')}</span>
                    <span className="font-semibold text-slate-200">{L(host.renewal)}</span>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{L(host.badge)}</span>
                  <span className="font-mono" dir="ltr">{host.storage} · {host.cpu}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Comparison Table */}
        <div className="hidden overflow-x-auto rounded-2xl border border-slate-800/90 bg-[#0B111C] md:block">
          <table className="w-full min-w-[680px] border-collapse text-start text-sm">
            <thead>
              <tr className="border-b border-slate-800 bg-[#070B12] text-xs font-bold text-slate-400">
                <th className="px-5 py-3.5 text-start">{t('الاستضافة', 'Panel')}</th>
                <th className="px-4 py-3.5 text-start">{t('الذاكرة (RAM)', 'Memory (RAM)')}</th>
                <th className="px-4 py-3.5 text-start">{t('التخزين و CPU', 'Storage and CPU')}</th>
                <th className="px-4 py-3.5 text-start">{t('نظام التجديد', 'Renewal')}</th>
                <th className="px-4 py-3.5 text-start">{t('الميزة الأبرز', 'Standout feature')}</th>
                <th className="px-5 py-3.5 text-start">{t('الرابط', 'Link')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {HOSTING_PROVIDERS.map((host) => {
                const selected = host.id === activeHostId;
                return (
                  <tr
                    key={host.id}
                    onClick={() => setActiveHostId(host.id)}
                    className={`cursor-pointer transition-colors ${
                      selected ? 'bg-[#00E5FF]/[0.06]' : 'hover:bg-slate-800/30'
                    }`}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-extrabold text-white">{host.name}</span>
                        {host.recommended && (
                          <span className="rounded-md border border-emerald-500/35 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                            {t('موصى به', 'Recommended')}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4 font-mono text-xs font-semibold text-[#00E5FF]" dir="ltr">
                      {host.ram}
                    </td>
                    <td className="px-4 py-4 font-mono text-xs text-slate-300" dir="ltr">
                      {host.storage} · {host.cpu}
                    </td>
                    <td className="px-4 py-4 text-xs font-semibold text-slate-200">{L(host.renewal)}</td>
                    <td className="px-4 py-4 text-xs text-slate-400">{L(host.badge)}</td>
                    <td className="px-5 py-4">
                      <a
                        href={host.dashboardUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-[#070B12] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
                      >
                        <span>{t('فتح', 'Open')}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Why NOT Render or Replit Callout ── */}
      <section className="mb-12 rounded-2xl border border-rose-500/30 bg-rose-500/[0.06] p-5 sm:p-6">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-500/35 bg-rose-500/15 text-rose-300">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-lg font-extrabold text-rose-200">
              {t(
                'لماذا لا ننصح بـ Render أو Replit لتشغيل بوت واتساب؟',
                'Why we do not recommend Render or Replit for a WhatsApp bot'
              )}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              {t(
                'الخطط المجانية في Render تدخل في وضع السكون (Sleep) بعد دقائق من الخمول، وتمتلك قرصاً مؤقتاً يمسح مجلد الجلسة عند كل إعادة تشغيل، ما يضطرك لإعادة ربط واتساب باستمرار. أما Replit فلم يعد يدعم التشغيل الدائم 24/7 في خطته المجانية. الخيارات أعلاه كلها توفر قرصاً دائماً وتشغيلاً حقيقياً 24/7.',
                'The free Render plans fall asleep after a few idle minutes and use an ephemeral disk that wipes the session folder on every restart, so you have to re-link WhatsApp again and again. Replit no longer supports permanent 24/7 running on its free plan. Every option above gives you a persistent disk and real 24/7 uptime.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* ── Tabbed Step-by-Step Host Guide ── */}
      <section className="mb-12">
        <div className="mb-5">
          <h2 className="font-display text-2xl font-black text-white">
            {t('شرح الضبط خطوة بخطوة لكل لوحة', 'Step-by-step setup for each panel')}
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            {t(
              'اختر اللوحة التي تفضلها لعرض خطوات التركيب والتشغيل الخاصة بها:',
              'Pick the panel you prefer to see its install and run steps:'
            )}
          </p>
        </div>

        {/* Provider Tabs */}
        <div
          className="mb-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          role="tablist"
          aria-label={t('اختيار اللوحة المجانية', 'Choose a free panel')}
        >
          {HOSTING_PROVIDERS.map((host) => {
            const isActive = host.id === activeHostId;
            return (
              <button
                key={host.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveHostId(host.id)}
                className={`flex min-h-[58px] cursor-pointer flex-col items-start justify-center rounded-xl border px-4 py-3 text-start transition-all ${
                  isActive
                    ? 'border-[#00E5FF]/60 bg-[#00E5FF]/10 text-white'
                    : 'border-slate-800 bg-[#0B111C] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-display text-sm font-extrabold">{host.name}</span>
                  <span className="font-mono text-[11px] text-[#00E5FF]" dir="ltr">
                    {host.ram.replace(' RAM', '')}
                  </span>
                </div>
                <span className="mt-0.5 text-[11px] text-slate-400">{L(host.renewal)}</span>
              </button>
            );
          })}
        </div>

        {/* Active Host Card */}
        <div className="rounded-2xl border border-slate-800/90 bg-[#0B111C] p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-display text-2xl font-black text-white">{activeHost.name}</h3>
                <span className="rounded-full border border-emerald-500/35 bg-emerald-500/12 px-3 py-0.5 text-xs font-bold text-emerald-300">
                  {L(activeHost.badge)}
                </span>
              </div>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                {L(activeHost.summary)}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#070B12] px-3 py-1.5 text-[#00E5FF]">
                  <Cpu className="h-3.5 w-3.5" />
                  <span dir="ltr">{activeHost.ram} · {activeHost.cpu}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#070B12] px-3 py-1.5 text-slate-300">
                  <HardDrive className="h-3.5 w-3.5 text-emerald-400" />
                  <span dir="ltr">{activeHost.storage}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#070B12] px-3 py-1.5 text-slate-200">
                  <RefreshCw className="h-3.5 w-3.5 text-[#00E5FF]" />
                  <span>{L(activeHost.renewal)}</span>
                </span>
              </div>
            </div>

            <a
              href={activeHost.dashboardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#00E5FF] px-5 py-2.5 text-sm font-extrabold text-[#05080F] transition-colors hover:bg-[#3AEBFF]"
            >
              <span>{t(`افتح لوحة ${activeHost.name}`, `Open the ${activeHost.name} panel`)}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {activeHost.renewalWarning && (
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-amber-100">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
              <span>{L(activeHost.renewalWarning)}</span>
            </div>
          )}

          {/* Numbered Steps for Selected Host */}
          <ol className="mt-6 space-y-4">
            {activeHost.steps.map((step, index) => (
              <li
                key={step.title.ar}
                className="flex items-start gap-4 rounded-xl border border-slate-800/80 bg-[#070B12] p-4 sm:p-5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#00E5FF]/35 bg-[#00E5FF]/10 font-mono text-xs font-bold text-[#00E5FF]">
                  0{index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h4 className="font-display text-base font-extrabold text-white">{L(step.title)}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{L(step.detail)}</p>
                  {step.highlight && (
                    <div className="mt-2.5 inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#05080F] px-3 py-1.5 font-mono text-xs text-emerald-300" dir="ltr">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{step.highlight}</span>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Instant config.js & ENV Generator ── */}
      <ConfigGenerator />
    </div>
  );
}
