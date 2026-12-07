import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Download,
  ExternalLink,
  Github,
  Menu,
  Server,
  Shield,
  Smartphone,
  Terminal,
  X,
} from 'lucide-react';
import { LINKS } from '../data/links';

const NAV_ITEMS = [
  { to: '/', label: 'الرئيسية', icon: Shield, end: true },
  { to: '/termux', label: 'دليل Termux', icon: Smartphone, end: false },
  { to: '/hosting', label: 'الاستضافة 24/7', icon: Server, end: false },
  { to: '/commands', label: 'دليل الأوامر', icon: Terminal, end: false },
];

export function Layout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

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
                نظام حماية مجموعات واتساب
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
          <div className="hidden items-center gap-2.5 md:flex">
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
              href={LINKS.latestZip}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#00E5FF] px-4 text-sm font-bold text-[#05080F] transition-colors hover:bg-[#38EDFF]"
            >
              <Download className="h-4 w-4" />
              <span>تحميل v2.0.0</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-[#0B111C] text-slate-200 md:hidden cursor-pointer"
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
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

      {/* Clean Minimal Footer */}
      <footer className="relative z-10 mt-20 border-t border-slate-800/80 bg-[#05080F]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-2.5">
                <Shield className="h-5 w-5 text-[#00E5FF]" />
                <span className="font-display text-lg font-black text-white">أثير v2.0</span>
                <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                  OPEN SOURCE
                </span>
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
                نظام مفتوح المصدر لحماية وإدارة مجموعات واتساب بسرعة 0ms بدون Rate Limit، مصمم
                ليعمل بخفة تامة على Termux والاستضافات المجانية بـ 6 مكتبات فقط.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white">الأقسام السريعة</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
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
              <h3 className="text-sm font-bold text-white">الروابط الرسمية</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>
                  <a
                    href={LINKS.githubRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00E5FF]"
                  >
                    <span>المستودع على GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.latestZip}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00E5FF]"
                  >
                    <span>تحميل الحزمة الرسمية v2.0.0 (ZIP)</span>
                    <Download className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.releasesPage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00E5FF]"
                  >
                    <span>سجل الإصدارات (Releases)</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500">
            <p>مشروع أثير مفتوح المصدر برخصة ISC — مبني للسرعة والاستقرار.</p>
            <p className="font-mono" dir="ltr">
              Aetherdz/atheer-bot · v2.0.0
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
