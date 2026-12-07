import { useState } from 'react';
import { Terminal, ShieldCheck, Activity } from 'lucide-react';
import { ASCII_LOGO_LINES, TERMINAL_THEMES, type TerminalTheme } from '../data/themes';

export function TerminalSimulator() {
  const [activeId, setActiveId] = useState<TerminalTheme['id']>('cyber');
  const theme = TERMINAL_THEMES.find((t) => t.id === activeId) ?? TERMINAL_THEMES[0];
  const { boxChars } = theme;
  const horizontalRule = boxChars.h.repeat(56);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#05080F] shadow-2xl shadow-black/60">
      {/* Subtle accent top hairline */}
      <div
        className="h-[2px] w-full transition-colors duration-300"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${theme.accent} 50%, transparent 100%)`,
        }}
      />

      {/* Window Titlebar + Theme Switcher */}
      <div
        dir="ltr"
        className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-800/80 bg-[#0B111C] px-4 py-2.5"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span
              className="h-2.5 w-2.5 rounded-full transition-colors duration-300"
              style={{ backgroundColor: theme.accent }}
            />
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
            <Terminal className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accent }} />
            <span className="truncate">atheer@runtime</span>
          </div>
        </div>

        {/* 5 Real Built-in Theme Tabs */}
        <div
          className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#070B12] p-1"
          role="tablist"
          aria-label="ثيمات تيرمنال أثير الخمسة"
        >
          {TERMINAL_THEMES.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className={`flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-slate-800/90 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: item.accent }}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Terminal Screen Body */}
      <div className="code-scroll overflow-x-auto p-4 sm:p-5" dir="ltr">
        {/* Command Prompt Line */}
        <div className="mb-3 flex items-center gap-2 font-mono text-xs text-slate-400">
          <span style={{ color: theme.accent }}>$</span>
          <span className="text-slate-200">npm start</span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            CONNECTED
          </span>
        </div>

        {/* Authentic ASCII Logo Frame */}
        <pre className="font-mono text-[8.5px] leading-[1.35] sm:text-[10.5px] md:text-[11px] select-text">
          <div style={{ color: theme.borderTop }}>
            {`${boxChars.tl}${horizontalRule}${boxChars.tr}`}
          </div>
          {ASCII_LOGO_LINES.map((line, i) => (
            <div key={i}>
              <span style={{ color: theme.barLeft }}>{boxChars.v}</span>
              <span>   </span>
              <span className="font-bold" style={{ color: theme.palette[i] }}>
                {line}
              </span>
              <span>   </span>
              <span style={{ color: theme.barRight }}>{boxChars.v}</span>
            </div>
          ))}
          <div style={{ color: theme.borderMid }}>
            {`${boxChars.ml}${horizontalRule}${boxChars.mr}`}
          </div>
          <div>
            <span style={{ color: theme.barLeft }}>{boxChars.v}</span>
            <span
              className="inline-block w-[56ch] text-center font-bold"
              style={{ color: theme.subtitleColor }}
            >
              {theme.subtitle}
            </span>
            <span style={{ color: theme.barRight }}>{boxChars.v}</span>
          </div>
          <div style={{ color: theme.borderBottom }}>
            {`${boxChars.bl}${horizontalRule}${boxChars.br}`}
          </div>
        </pre>

        {/* Authentic ATHEER RUNTIME Box (matches main.js logger.panel) */}
        <div
          className="mt-4 rounded-xl border bg-[#070C16]/90 p-3.5 font-mono text-[11.5px] transition-colors duration-300"
          style={{ borderColor: `${theme.accent}44` }}
        >
          <div className="mb-2.5 flex items-center justify-between border-b border-slate-800/80 pb-2">
            <span className="font-bold tracking-wider" style={{ color: theme.accent }}>
              // ATHEER RUNTIME
            </span>
            <span className="text-[10px] text-slate-400">
              Theme #{theme.index} · {theme.themeName}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-x-4 gap-y-2 text-slate-300 sm:grid-cols-2">
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span className="text-slate-500">Account:</span>
              <span className="text-slate-100">atheer</span>
            </div>
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span className="text-slate-500">Signal Cache:</span>
              <span className="text-emerald-400">RAM HIT 98.4%</span>
            </div>
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span className="text-slate-500">Anti-Spam:</span>
              <span className="text-emerald-400">0ms (Contact/Link/VCF)</span>
            </div>
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span className="text-slate-500">Rate Shield:</span>
              <span style={{ color: theme.accent }}>O(1) Admin Index</span>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-2 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>Protection: Contact:ON | Link:ON | BotKick:ON</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5" style={{ color: theme.accent }} />
              <span>43 commands loaded</span>
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Footer Hint */}
      <div className="flex items-center justify-between border-t border-slate-800/80 bg-[#0B111C]/80 px-4 py-2 text-xs text-slate-400">
        <span>جرّب التبديل بين ثيمات التيرمنال الخمسة الحقيقية المدمجة في أثير</span>
        <span className="font-mono text-[11px] text-slate-500" dir="ltr">
          themes/1..5
        </span>
      </div>
    </div>
  );
}
