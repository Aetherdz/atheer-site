import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Download,
  ExternalLink,
  Github,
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
import { LINKS } from '../data/links';
import { useLatestRelease } from '../hooks/useLatestRelease';

const NAV_ITEMS = [
  { to: '/', label: 'الرئيسية', shortLabel: 'الرئيسية', icon: Shield, end: true },
  { to: '/termux', label: 'دليل Termux', shortLabel: 'Termux', icon: Smartphone, end: false },
  { to: '/hosting', label: 'الاستضافة 24/7', shortLabel: 'الاستضافة', icon: Server, end: false },
  { to: '/commands', label: 'دليل الأوامر', shortLabel: 'الأوامر', icon: Terminal, end: false },
];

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
      {/* Subtle Architectural Grid Background */}
      <div className="bg-grid-pattern pointer-events-none fixed inset-0 opacity-60" aria-hidden="true" />

      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070B12]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Wordmark */}
          <Link to="/" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E5FF]/35 bg-[#0B111C] text-[#00E5FF] transition-colors group-hover:border-[#00E5FF]/70">
              <Shield className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-black tracking-tight text-white">
                  أثير
                </span>
                <span className="rounded border border-[#00E5FF]/30 bg-[#00E5FF]/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#00E5FF]">
                  v2.0
                </span>
              </div>
              <span className="text-[11px] text-slate-400">
                بوت حماية مجموعات واتساب
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="التنقل الرئيسي">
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

          {/* Desktop Action Buttons */}
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => setIsLight((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0B111C] text-amber-300 transition-colors hover:border-amber-400/50 hover:text-amber-200 cursor-pointer"
              aria-label={isLight ? 'التبديل للوضع الليلي' : 'التبديل للوضع النهاري'}
              title={isLight ? 'الوضع الليلي' : 'الوضع النهاري'}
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
              <span>تحميل {release.tag}</span>
            </a>
          </div>

          {/* Mobile Controls (Theme Toggle + Menu Button) */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setIsLight((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0B111C] text-amber-300 cursor-pointer"
              aria-label={isLight ? 'التبديل للوضع الليلي' : 'التبديل للوضع النهاري'}
            >
              {isLight ? <Moon className="h-4 w-4 text-indigo-600" /> : <Sun className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0B111C] text-slate-200 cursor-pointer"
              aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-800/80 bg-[#0B111C] px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-1.5" aria-label="التنقل على الهاتف">
              {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex min-h-[46px] items-center gap-3 rounded-xl px-4 text-sm font-semibold transition-colors ${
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
                href={LINKS.latestZip}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#00E5FF] px-3 text-sm font-bold text-[#05080F]"
              >
                <Download className="h-4 w-4" />
                <span>تحميل ZIP</span>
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

      {/* Main Page View */}
      <main className="relative z-10 flex-1">{children}</main>

      {/* Compact Proportional Footer (Extra bottom clearance for mobile bottom bar) */}
      <footer className="relative z-10 mt-12 border-t border-slate-800/80 bg-[#05080F] pb-16 sm:mt-16 md:pb-0">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-[#00E5FF]" />
                <span className="font-display text-base font-black text-white">أثير v2.0</span>
                <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                  OPEN SOURCE
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                بوت حماية وإدارة مجموعات واتساب مفتوح المصدر بـ 6 مكتبات خفيفة فقط وسرعة 0ms.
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
                <h3 className="font-bold text-slate-200">الأقسام</h3>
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
                <h3 className="font-bold text-slate-200">الروابط</h3>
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
                      href={LINKS.latestZip}
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#00E5FF]"
                    >
                      <span>تحميل v2.0.0</span>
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
                      <span>الإصدارات</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-4 text-[11px] text-slate-500">
            <p>أثير مفتوح المصدر برخصة MIT</p>
            <p className="font-mono" dir="ltr">
              Aetherdz/atheer-bot · {release.tag}
            </p>
          </div>
        </div>
      </footer>

      {/* Compact Sticky Mobile Bottom Navigation Bar */}
      <nav
        aria-label="شريط التنقل السريع للجوال"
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
