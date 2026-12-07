import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Film,
  Gamepad2,
  Layers,
  Lock,
  Search,
  Settings,
  Shield,
  Terminal,
  Users,
} from 'lucide-react';
import {
  BOT_COMMANDS,
  COMMAND_CATEGORIES,
  type BotCommand,
  type CommandCategory,
} from '../data/commands';

const CATEGORY_ICONS: Record<CommandCategory, typeof Shield> = {
  all: Layers,
  shield: Shield,
  system: Settings,
  group: Users,
  media: Film,
  games: Gamepad2,
};

const CATEGORY_LABELS: Record<Exclude<CommandCategory, 'all'>, string> = {
  shield: 'الحماية',
  system: 'النظام',
  group: 'المجموعة',
  media: 'الوسائط',
  games: 'الألعاب',
};

export function CommandsPage() {
  const [activeCategory, setActiveCategory] = useState<CommandCategory>('all');
  const [query, setQuery] = useState('');
  const [prefix, setPrefix] = useState('.');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOT_COMMANDS.filter((item) => {
      const catOk = activeCategory === 'all' || item.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      const haystack = [
        item.cmd,
        item.syntax,
        item.description,
        ...(item.aliases ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, query]);

  const copyCommand = async (item: BotCommand) => {
    const text =
      item.id === 'anti-contact-engine' ? `${prefix}اعدادات` : `${prefix}${item.cmd}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(item.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === item.id ? null : prev));
    }, 1600);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Header */}
      <header className="mb-8 border-b border-slate-800/80 pb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 px-3 py-1 text-xs font-semibold text-[#00E5FF]">
          <Terminal className="h-3.5 w-3.5" />
          <span>مستكشف الأوامر التفاعلي — Atheer v2.0</span>
        </div>
        <h1 className="font-display text-3xl font-black text-white sm:text-4xl">
          دليل أوامر بوت أثير الكامل
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          ابحث بالعربية أو بالإنجليزية، صفِّ حسب القسم، وانسخ أي أمر مباشرة بضغطة واحدة.
          يشمل النظام <strong className="text-white">43 أمراً ومرادفاً مدمجاً</strong> بالإضافة إلى المحركات التلقائية في الخلفية.
        </p>
      </header>

      {/* Search + Prefix Controls */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن أمر مثل: طلبات، طرد_بوت، اعدادات، روابط، فحص..."
            className="min-h-[46px] w-full rounded-xl border border-slate-800 bg-[#0B111C] pr-10 pl-4 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
          />
        </div>

        {/* Live Prefix Preview Switcher */}
        <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0B111C] px-3 py-1.5">
          <span className="text-xs font-semibold text-slate-400">البريفكس:</span>
          {['.', '!', '#'].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPrefix(p)}
              className={`h-8 w-8 rounded-lg font-mono text-sm font-bold transition-colors cursor-pointer ${
                prefix === p
                  ? 'bg-[#00E5FF] text-[#05080F]'
                  : 'bg-[#070B12] text-slate-400 hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Tabs (Zero Emoji — Lucide SVG Only) */}
      <div
        className="mb-7 flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="تصنيفات الأوامر"
      >
        {COMMAND_CATEGORIES.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.id];
          const isActive = activeCategory === cat.id;
          const count =
            cat.id === 'all'
              ? BOT_COMMANDS.length
              : BOT_COMMANDS.filter((c) => c.category === cat.id).length;

          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat.id)}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'border-[#00E5FF]/55 bg-[#00E5FF]/12 text-[#00E5FF]'
                  : 'border-slate-800 bg-[#0B111C] text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{cat.label}</span>
              <span
                className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                  isActive ? 'bg-[#00E5FF]/20 text-[#00E5FF]' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Commands Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0B111C] p-10 text-center">
          <p className="font-display text-lg font-bold text-white">لا توجد نتائج مطابقة للبحث</p>
          <p className="mt-1 text-sm text-slate-400">
            جرّب كلمة أخرى مثل &quot;طلبات&quot; أو &quot;اعدادات&quot; أو امسح مربع البحث.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((item) => {
            const isCopied = copiedId === item.id;
            const displaySyntax =
              item.id === 'anti-contact-engine' ? item.syntax : `${prefix}${item.syntax}`;

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B111C] p-5 transition-colors hover:border-slate-700 hover:bg-[#0E1624]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <code
                        dir="rtl"
                        className="inline-flex min-h-[38px] max-w-full items-center overflow-x-auto rounded-lg border border-[#00E5FF]/25 bg-[#05080F] px-3 py-1.5 font-sans text-sm font-bold tracking-normal text-[#00E5FF]"
                      >
                        {displaySyntax}
                      </code>
                    </div>

                    <button
                      type="button"
                      onClick={() => copyCommand(item)}
                      className={`inline-flex h-[38px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                        isCopied
                          ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                          : 'border-slate-700 bg-[#070B12] text-slate-300 hover:border-[#00E5FF]/40 hover:text-[#00E5FF]'
                      }`}
                      aria-label={`نسخ الأمر ${item.cmd}`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>نُسخ</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>نسخ</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>

                  {item.aliases && item.aliases.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="text-slate-500">مرادفات:</span>
                      {item.aliases.map((alias) => (
                        <code
                          key={alias}
                          className="rounded border border-slate-800 bg-[#070B12] px-2 py-0.5 font-sans text-xs font-medium text-slate-300"
                        >
                          {prefix}
                          {alias}
                        </code>
                      ))}
                    </div>
                  )}
                </div>

                {/* Permission & Category Badges */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-semibold ${
                        item.permission === 'elite'
                          ? 'border-amber-500/35 bg-amber-500/10 text-amber-300'
                          : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                      }`}
                    >
                      <Lock className="h-3 w-3" />
                      <span>{item.permission === 'elite' ? 'نخبة' : 'للجميع'}</span>
                    </span>
                    <span className="rounded-md border border-slate-800 bg-[#070B12] px-2 py-0.5 text-slate-400">
                      {CATEGORY_LABELS[item.category]}
                    </span>
                  </div>
                  <span className="text-slate-500">النطاق: {item.scope}</span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
