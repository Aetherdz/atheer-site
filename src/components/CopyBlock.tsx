import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { useLang } from '../contexts/LangContext';

interface CopyBlockProps {
  code: string;
  label?: string;
  compact?: boolean;
  multiline?: boolean;
  accent?: 'cyan' | 'emerald';
}

export function CopyBlock({
  code,
  label,
  compact = false,
  multiline = false,
  accent = 'cyan',
}: CopyBlockProps) {
  const [copied, setCopied] = useState(false);
  const { t } = useLang();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const accentBtn =
    accent === 'emerald'
      ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-300 hover:bg-emerald-500/20'
      : 'border-[#00E5FF]/35 bg-[#00E5FF]/10 text-[#00E5FF] hover:bg-[#00E5FF]/20';

  return (
    <div className="keep-dark overflow-hidden rounded-xl border border-slate-800/90 bg-[#05080F] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      {label && (
        <div className="flex items-center justify-between gap-3 border-b border-slate-800/80 bg-[#0B111C]/90 px-3.5 py-2">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-[#00E5FF]" />
            <span>{label}</span>
          </div>
          {multiline && (
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex min-h-[32px] shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                copied
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                  : accentBtn
              }`}
              aria-label="نسخ الأمر"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>{t('تم النسخ', 'Copied')}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{t('نسخ', 'Copy')}</span>
                </>
              )}
            </button>
          )}
        </div>
      )}

      <div
        className={`flex items-center justify-between gap-3 ${
          compact ? 'px-3 py-2.5' : 'px-3.5 py-3'
        }`}
      >
        <pre
          dir="ltr"
          className="code-scroll min-w-0 flex-1 overflow-x-auto whitespace-pre text-left font-mono text-[12.5px] leading-relaxed text-slate-100 sm:text-[13px]"
        >
          <code>{code}</code>
        </pre>

        {!multiline && (
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors cursor-pointer ${
              copied
                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                : accentBtn
            }`}
            aria-label="نسخ الأمر"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>{t('تم', 'Done')}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{t('نسخ', 'Copy')}</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
