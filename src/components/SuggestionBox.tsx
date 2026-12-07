import { useState } from 'react';
import { Mail, MessageSquare, Send, Sparkles } from 'lucide-react';
import { useLang } from '../contexts/LangContext';
import { LINKS } from '../data/links';

export function SuggestionBox() {
  const { t, isEn } = useLang();
  const [kind, setKind] = useState<'cmd' | 'feat' | 'bug'>('cmd');
  const [message, setMessage] = useState('');

  const TYPES = [
    { id: 'cmd' as const, label: t('اقتراح أمر جديد', 'New Command Idea'), color: 'border-cyan-500/40 bg-cyan-500/12 text-[#00E5FF]' },
    { id: 'feat' as const, label: t('فكرة تطوير', 'Feature Suggestion'), color: 'border-violet-500/40 bg-violet-500/12 text-violet-400' },
    { id: 'bug' as const, label: t('الإبلاغ عن مشكلة', 'Report a Bug'), color: 'border-rose-500/40 bg-rose-500/12 text-rose-300' },
  ];

  const selectedLabel = TYPES.find((item) => item.id === kind)?.label ?? 'Suggestion';
  const trimmed = message.trim();

  const generatedText = isEn
    ? trimmed
      ? `Hello Atheer Bot Developer,\nType: ${selectedLabel}\nDetails: ${trimmed}`
      : `Hello Atheer Bot Developer, I have a ${selectedLabel} for Atheer Bot: `
    : trimmed
      ? `مرحباً مطوّر بوت أثير،\nالنوع: ${selectedLabel}\nالتفاصيل: ${trimmed}`
      : `مرحباً مطوّر بوت أثير، لدي ${selectedLabel} لبوت أثير: `;

  const whatsappHref = `${LINKS.contactWhatsapp}?text=${encodeURIComponent(generatedText)}`;
  const mailHref = `mailto:${LINKS.contactEmail}?subject=${encodeURIComponent(
    `[Atheer Bot] ${selectedLabel}`
  )}&body=${encodeURIComponent(generatedText)}`;

  return (
    <section
      id="suggest"
      className="relative overflow-hidden rounded-2xl border border-violet-500/30 bg-[#0B111C] p-5 sm:p-7"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
        style={{ background: 'linear-gradient(90deg, #00E5FF 0%, #8B5CF6 50%, #10B981 100%)' }}
      />

      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-lg">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-bold text-violet-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t('تواصل مباشر مع المطوّر', 'Direct Developer Contact')}</span>
          </div>
          <h2 className="font-display text-2xl font-black text-white">
            {t('عندك فكرة أمر جديد أو مشكلة في البوت؟', 'Have a command idea or found a bug?')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            {t(
              'اختر نوع رسالتك واكتب فكرتك، وسنجهّز لك الرسالة فوراً لإرسالها بضغطة واحدة عبر واتساب أو البريد.',
              'Pick a category, write a quick note, and we pre-fill the message for 1-tap sending via WhatsApp or Email.'
            )}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {TYPES.map((item) => {
              const active = kind === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setKind(item.id)}
                  className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? item.color
                      : 'border-slate-800 bg-[#070B12] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-full max-w-xl space-y-3">
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t(
              'اكتب اقتراحك أو وصف المشكلة هنا باختصار... (مثال: أريد أمر يمنع الصور المتحركة)',
              'Write your idea or issue briefly... (e.g., Add an anti-GIF command)'
            )}
            className="w-full rounded-xl border border-slate-700/80 bg-[#070B12] p-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
          />

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-extrabold text-[#05100B] transition-colors hover:bg-emerald-400"
            >
              <Send className="h-4 w-4 shrink-0" />
              <span>{t('إرسال جاهز عبر واتساب', 'Send via WhatsApp')}</span>
            </a>

            <a
              href={mailHref}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/12 px-4 py-2.5 text-sm font-bold text-violet-300 transition-colors hover:bg-violet-500/20"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span>{t('إرسال عبر البريد', 'Send via Email')}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-mono" dir="ltr">
              <MessageSquare className="h-3 w-3 text-emerald-400" />
              {LINKS.contactPhoneDisplay}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono" dir="ltr">
              <Mail className="h-3 w-3 text-violet-400" />
              {LINKS.contactEmail}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
