import { useEffect, useState } from 'react';
import {
  Activity,
  CheckCheck,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { ASCII_LOGO_LINES, TERMINAL_THEMES, type TerminalTheme } from '../data/themes';
import { BOT_COMMANDS } from '../data/commands';
import { useLang } from '../contexts/LangContext';

type PreviewMode = 'terminal' | 'whatsapp';
type DemoCmd = 'health' | 'settings' | 'requests';

const ATHEER_LINE = '⎔⋅• ━ ╼╃ ⌬〔 ◆ 〕⌬ ╄╾ ━ •⋅⎔';

function renderProgress(pct: number, slots = 12) {
  const filled = Math.round((pct / 100) * slots);
  return `${'▰'.repeat(filled)}${'▱'.repeat(Math.max(0, slots - filled))} ${pct}%`;
}

export function TerminalSimulator() {
  const [mode, setMode] = useState<PreviewMode>('terminal');
  const [activeId, setActiveId] = useState<TerminalTheme['id']>('cyber');
  const [demoCmd, setDemoCmd] = useState<DemoCmd>('health');
  const [progress, setProgress] = useState<number>(28);
  const [replayKey, setReplayKey] = useState<number>(0);
  const { t } = useLang();

  const theme = TERMINAL_THEMES.find((t) => t.id === activeId) ?? TERMINAL_THEMES[0];
  const { boxChars } = theme;
  const horizontalRule = boxChars.h.repeat(56);

  // Live animated loading sequence whenever WhatsApp preview switches to .فحص or replays
  useEffect(() => {
    if (mode !== 'whatsapp' || demoCmd !== 'health') return;
    setProgress(28);
    const t1 = window.setTimeout(() => setProgress(67), 650);
    const t2 = window.setTimeout(() => setProgress(100), 1350);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [mode, demoCmd, replayKey]);

  const userSentText =
    demoCmd === 'health' ? '.فحص' : demoCmd === 'settings' ? '.اعدادات' : '.طلبات فحص';

  return (
    <div className="keep-dark relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#05080F] shadow-2xl shadow-black/60">
      {/* Subtle accent top hairline */}
      <div
        className="h-[2px] w-full transition-colors duration-300"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${
            mode === 'whatsapp' ? '#10B981' : theme.accent
          } 50%, transparent 100%)`,
        }}
      />

      {/* Top Mode Switcher Bar (Terminal TUI vs WhatsApp Chat Preview) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 bg-[#0B111C] px-3.5 py-2.5">
        <div
          className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-[#070B12] p-1"
          role="tablist"
          aria-label="وضع المعاينة"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'terminal'}
            onClick={() => setMode('terminal')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              mode === 'terminal'
                ? 'bg-[#00E5FF]/15 text-[#00E5FF]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>{t('التيرمنال', 'Terminal')}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === 'whatsapp'}
            onClick={() => setMode('whatsapp')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              mode === 'whatsapp'
                ? 'bg-emerald-500/15 text-emerald-300'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>{t('معاينة واتساب', 'WhatsApp Preview')}</span>
          </button>
        </div>

        {/* Contextual Controls: 5 Themes (Terminal) OR 3 Live Commands (WhatsApp) */}
        {mode === 'terminal' ? (
          <div
            dir="ltr"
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
        ) : (
          <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#070B12] p-1">
            {(
              [
                ['health', '.فحص'],
                ['settings', '.اعدادات'],
                ['requests', '.طلبات'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setDemoCmd(id);
                  setReplayKey((k) => k + 1);
                }}
                className={`rounded-md px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
                  demoCmd === id
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
            {demoCmd === 'health' && (
              <button
                type="button"
                onClick={() => setReplayKey((k) => k + 1)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
                aria-label="إعادة شريط التحميل"
                title="إعادة تشغيل شريط التحميل"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* ── Mode 1: Terminal Simulator ── */}
      {mode === 'terminal' ? (
        <>
          <div className="code-scroll overflow-x-auto p-4 sm:p-5" dir="ltr">
            <div className="mb-3 flex items-center gap-2 font-mono text-xs text-slate-400">
              <span style={{ color: theme.accent }}>$</span>
              <span className="text-slate-200">npm start</span>
              <span className="ml-auto inline-flex items-center gap-1.5 rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                CONNECTED
              </span>
            </div>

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
                  <span>{BOT_COMMANDS.length} commands loaded</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-800/80 bg-[#0B111C]/80 px-4 py-2 text-xs text-slate-400">
            <span>{t('جرّب التبديل بين ثيمات التيرمنال الخمسة أو معاينة واتساب', 'Try switching the 5 terminal themes or live WhatsApp preview')}</span>
            <span className="font-mono text-[11px] text-slate-500" dir="ltr">
              themes/1..5
            </span>
          </div>
        </>
      ) : (
        /* ── Mode 2: Interactive Live WhatsApp Chat Preview ── */
        <>
          <div className="min-h-[346px] space-y-3 bg-[#090F18] p-4 sm:p-5">
            {/* Outgoing User Message Bubble */}
            <div className="flex justify-start">
              <div className="inline-flex items-end gap-2 rounded-2xl rounded-tr-sm border border-emerald-500/30 bg-[#0D3B2E] px-3.5 py-2 text-sm font-bold text-white shadow-sm">
                <span>{userSentText}</span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-normal text-emerald-200/75" dir="ltr">
                  17:28
                  <CheckCheck className="h-3 w-3 text-[#00E5FF]" />
                </span>
              </div>
            </div>

            {/* Incoming Atheer V2 Ornamental Card Bubble */}
            <div className="flex justify-end">
              <div className="w-full max-w-[96%] rounded-2xl rounded-tl-sm border border-slate-800 bg-[#111A28] p-3.5 text-right text-xs leading-relaxed text-slate-100 shadow-md sm:text-[13px]">
                <div className="font-bold text-white">𓄲 ╏ 𝐀.𝐓𝐇𝐄𝐄𝐑-𝑽-𝟐 :</div>
                <div className="mt-0.5 font-mono text-[11px] text-[#00E5FF]/85">{ATHEER_LINE}</div>

                {demoCmd === 'health' && (
                  <div className="my-3 space-y-2">
                    <div className="font-bold text-white">
                      ◈ ↷ {progress < 100 ? 'فحص نظام أثير.' : 'نتيجة فحص النظام.'}
                    </div>

                    <div
                      dir="ltr"
                      className="rounded-lg border border-slate-800/90 bg-[#080E18] px-3 py-1.5 text-left font-mono text-xs font-bold text-[#00E5FF]"
                    >
                      {renderProgress(progress)}
                    </div>

                    {progress < 100 ? (
                      <p className="text-xs italic text-slate-400">
                        جـاري الـشـغـل... قياس الاستجابة والكاش والدروع
                      </p>
                    ) : (
                      <div className="grid grid-cols-2 gap-1.5 pt-1 text-[11.5px] text-slate-300">
                        <div className="rounded-md bg-[#0A111D] px-2.5 py-1">
                          الاستجابة: <span className="font-mono text-[#00E5FF]" dir="ltr">3 ms</span>
                        </div>
                        <div className="rounded-md bg-[#0A111D] px-2.5 py-1">
                          الذاكرة: <span className="font-mono text-emerald-400" dir="ltr">68 MB</span>
                        </div>
                        <div className="rounded-md bg-[#0A111D] px-2.5 py-1">
                          صد 429: <span className="font-mono text-emerald-400" dir="ltr">0 errors</span>
                        </div>
                        <div className="rounded-md bg-[#0A111D] px-2.5 py-1">
                          الأوامر: <span className="font-mono text-white" dir="ltr">{BOT_COMMANDS.length}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {demoCmd === 'settings' && (
                  <div className="my-3 space-y-1.5 text-[12px]">
                    <div className="mb-2 font-bold text-white">◈ ↷ لوحة تحكم أثير.</div>
                    <div className="text-slate-200">
                      <code className="rounded bg-[#070B12] px-1.5 py-0.5 font-mono text-[#00E5FF]">1</code> ▸ <strong>الحماية</strong> — الطلبات، طرد البوتات، الروابط، جهات الاتصال
                    </div>
                    <div className="text-slate-200">
                      <code className="rounded bg-[#070B12] px-1.5 py-0.5 font-mono text-[#00E5FF]">2</code> ▸ <strong>البوت</strong> — تشغيل/إيقاف، النخبة، اللوق، ريستارت
                    </div>
                    <div className="text-slate-200">
                      <code className="rounded bg-[#070B12] px-1.5 py-0.5 font-mono text-[#00E5FF]">3</code> ▸ <strong>الأوامر</strong> — تخصيص صلاحيات كل أمر
                    </div>
                    <div className="text-slate-200">
                      <code className="rounded bg-[#070B12] px-1.5 py-0.5 font-mono text-[#00E5FF]">6</code> ▸ <strong>الثيمات</strong> — 5 ثيمات ATHEER جاهزة
                    </div>
                  </div>
                )}

                {demoCmd === 'requests' && (
                  <div className="my-3 space-y-2 text-[12px]">
                    <div className="font-bold text-white">◈ ↷ نتيجة فحص الطلبات المعلقة (14).</div>
                    <div
                      dir="ltr"
                      className="rounded-lg border border-slate-800/90 bg-[#080E18] px-3 py-1.5 text-left font-mono text-xs font-bold text-emerald-400"
                    >
                      {renderProgress(100)}
                    </div>
                    <div className="space-y-1 text-slate-300">
                      <div>▸ نظيف (بدون جهاز مرتبط): <strong className="text-emerald-400">11</strong> — تم قبولهم تلقائياً</div>
                      <div>▸ لديه جهاز/بوت مرتبط: <strong className="text-amber-300">2</strong> — تم رفضهم تلقائياً</div>
                      <div>▸ مدرج بالقائمة السوداء: <strong className="text-rose-400">1</strong> — تم رفضه وتنبيه القروب</div>
                    </div>
                  </div>
                )}

                <div className="font-mono text-[11px] text-[#00E5FF]/85">{ATHEER_LINE}</div>
                <div className="mt-1.5 inline-block rounded-md border-r-2 border-[#00E5FF] bg-[#080E18] px-2.5 py-1 text-[11px] font-bold text-slate-200">
                  ⸢ ◆ ╎𝐀.𝐓𝐇𝐄𝐄𝐑⏤͟͟͞͞𝑽-𝟐 ⸥
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-800/80 bg-[#0B111C]/80 px-4 py-2 text-xs text-slate-400">
            <span>معاينة حية لزخرفة وشريط التحميل الفعلي داخل واتساب</span>
            <span className="font-mono text-[11px] text-emerald-400" dir="ltr">
              core/ui.js
            </span>
          </div>
        </>
      )}
    </div>
  );
}
