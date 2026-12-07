import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Download,
  ExternalLink,
  Github,
  Globe,
  Mail,
  Menu,
  MessageSquare,
  Moon,
  Server,
  Shield,
  Smartphone,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { useLang } from '../contexts/LangContext';
import { LINKS } from '../data/links';
import { useLatestRelease } from '../hooks/useLatestRelease';

export function Layout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLight, setIsLight] = useState<boolean>(() => {
    try {
      return localStorage.getItem('atheer_theme_mode') === 'light';
    } catch {
      return false;
    }
  });
  const { pathname } = useLocation();
  const release = useLatestRelease();
  const { lang, toggleLang, t } = useLang();

  const NAV_ITEMS = [
    { to: '/', label: t('الرئيسية', 'Home'), shortLabel: t('الرئيسية', 'Home'), icon: Shield, end: true },
    { to: '/termux', label: t('دليل Termux', 'Termux Guide'), shortLabel: 'Termux', icon: Smartphone, end: false },
    { to: '/hosting', label: t('الاستضافة 24/7', 'Free Hosting'), shortLabel: t('الاستضافة', 'Hosting'), icon: Server, end: false },
    { to: '/commands', label: t('دليل الأوامر', 'Commands'), shortLabel: t('الأوامر', 'Commands'), icon: Terminal, end: false },
  ];

  useEffect(() => {
    const root = document.documentElement;
    if (isLight) {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
    try {
      localStorage.setItem('atheer_theme_mode', isLight ? 'light' : 'dark');
    } catch {}
  }, [isLight]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div className="relative flex min-h-dvh flex-col bg-[#070B12] text-slate-100">
      <div className="bg-grid-pattern pointer-events-none fixed inset-0 opacity-60" aria-hidden="true" />

      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070B12]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Clean Brand Wordmark (No Version Number Next to Atheer) */}
          <Link to="/" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E5FF]/35 bg-[#0B111C] text-[#00E5FF] transition-colors group-hover:border-[#00E5FF]/70">
              <Shield className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg font-black tracking-tight text-white">
                {t('أثير', 'Atheer')}
              </span>
              <span className="text-[11px] text-slate-400">
                {t('بوت حماية مجموعات واتساب', 'WhatsApp Group Protection Bot')}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 md:flex" aria-label={t('التنقل الرئيسي', 'Main navigation')}>
            {NAV_ITEMS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#00E5FF]/12 text-[#00E5FF]'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Action Controls (Lang Switch + Theme Switch + GitHub + Download) */}
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0B111C] px-3 font-mono text-xs font-bold text-slate-200 transition-colors hover:border-[#00E5FF]/50 hover:text-[#00E5FF] cursor-pointer"
              aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
              title={lang === 'ar' ? 'English' : 'العربية'}
            >
              <Globe className="h-3.5 w-3.5 text-[#00E5FF]" />
              <span>{lang === 'ar' ? 'EN' : 'AR'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsLight((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0B111C] text-amber-300 transition-colors hover:border-amber-400/50 cursor-pointer"
              aria-label={isLight ? t('الوضع الليلي', 'Dark Mode') : t('الوضع النهاري', 'Light Mode')}
              title={isLight ? t('الوضع الليلي', 'Dark Mode') : t('الوضع النهاري', 'Light Mode')}
            >
              {isLight ? <Moon className="h-4 w-4 text-indigo-600" /> : <Sun className="h-4 w-4" />}
            </button>

            <a
              href={LINKS.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-800 bg-[#0B111C] px-3.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={release.readyZipUrl}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#00E5FF] px-4 text-sm font-bold text-[#05080F] transition-colors hover:bg-[#38EDFF]"
            >
              <Download className="h-4 w-4" />
              <span>{t('تحميل البوت', 'Download')}</span>
            </a>
          </div>

          {/* Mobile Controls (Lang + Theme + Drawer) */}
          <div className="flex items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex h-10 items-center gap-1 rounded-xl border border-slate-800 bg-[#0B111C] px-2.5 font-mono text-xs font-bold text-slate-200 cursor-pointer"
              aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
            >
              <Globe className="h-3.5 w-3.5 text-[#00E5FF]" />
              <span>{lang === 'ar' ? 'EN' : 'AR'}</span>
            </button>
            <button
              type="button"
              onClick={() => setIsLight((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0B111C] text-amber-300 cursor-pointer"
              aria-label={isLight ? t('الوضع الليلي', 'Dark Mode') : t('الوضع النهاري', 'Light Mode')}
            >
              {isLight ? <Moon className="h-4 w-4 text-indigo-600" /> : <Sun className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0B111C] text-slate-200 cursor-pointer"
              aria-label={mobileOpen ? t('إغلاق القائمة', 'Close menu') : t('فتح القائمة', 'Open menu')}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-800/80 bg-[#0B111C] px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-1.5" aria-label={t('التنقل على الهاتف', 'Mobile navigation')}>
              {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center gap-3 rounded-xl px-4 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'border border-[#00E5FF]/30 bg-[#00E5FF]/12 text-[#00E5FF]'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-800 pt-4">
              <a
                href={release.readyZipUrl}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#00E5FF] px-3 text-sm font-bold text-[#05080F]"
              >
                <Download className="h-4 w-4" />
                <span>{t('تحميل جاهز', 'Ready ZIP')}</span>
              </a>
              <a
                href={LINKS.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#070B12] px-3 text-sm font-semibold text-slate-200"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10 flex-1">{children}</main>

      {/* Compact Proportional Footer */}
      <footer className="relative z-10 mt-12 border-t border-slate-800/80 bg-[#05080F] pb-16 sm:mt-16 md:pb-0">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-[#00E5FF]" />
                <span className="font-display text-base font-black text-white">
                  {t('أثير', 'Atheer')}
                </span>
                <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                  OPEN SOURCE
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {t(
                  'بوت حماية وإدارة مجموعات واتساب مفتوح المصدر، خفيف وسريع وبأزرار تفاعلية سهلة.',
                  'Open-source, lightweight, high-speed WhatsApp group protection bot with interactive buttons.'
                )}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
                <a
                  href={LINKS.contactMailto}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0B111C] px-2.5 py-1 font-mono text-slate-300 transition-colors hover:border-[#00E5FF]/40 hover:text-[#00E5FF]"
                  dir="ltr"
                >
                  <Mail className="h-3 w-3 text-[#00E5FF]" />
                  <span>{LINKS.contactEmail}</span>
                </a>
                <a
                  href={LINKS.contactWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0B111C] px-2.5 py-1 font-mono text-slate-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
                  dir="ltr"
                >
                  <MessageSquare className="h-3 w-3 text-emerald-400" />
                  <span>{LINKS.contactPhoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 text-xs sm:gap-12">
              <div>
                <h3 className="font-bold text-slate-200">{t('الأقسام', 'Sections')}</h3>
                <ul className="mt-2 space-y-1.5 text-slate-400">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to} className="transition-colors hover:text-[#00E5FF]">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-slate-200">{t('الروابط', 'Links')}</h3>
                <ul className="mt-2 space-y-1.5 text-slate-400">
                  <li>
                    <a
                      href={LINKS.githubRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#00E5FF]"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={release.readyZipUrl}
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#00E5FF]"
                    >
                      <span>{t('النسخة الجاهزة', 'Ready ZIP')}</span>
                      <Download className="h-3 w-3" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={LINKS.releasesPage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#00E5FF]"
                    >
                      <span>{t('الإصدارات', 'Releases')}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-4 text-[11px] text-slate-500">
            <p>{t('أثير مفتوح المصدر برخصة MIT', 'Atheer — Open Source under MIT License')}</p>
            <p className="font-mono" dir="ltr">
              Aetherdz/atheer-bot
            </p>
          </div>
        </div>
      </footer>

      {/* Compact Sticky Mobile Bottom Navigation Bar */}
      <nav
        aria-label={t('شريط التنقل السريع للجوال', 'Mobile quick navigation')}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-800/90 bg-[#070B12]/95 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-4 px-2 py-1.5">
          {NAV_ITEMS.map(({ to, shortLabel, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-bold transition-colors ${
                  isActive
                    ? 'bg-[#00E5FF]/12 text-[#00E5FF]'
                    : 'text-slate-400 hover:text-slate-200'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              <span>{shortLabel}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
