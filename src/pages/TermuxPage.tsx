import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  BatteryCharging,
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  FolderOpen,
  HelpCircle,
  KeyRound,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { CopyBlock } from '../components/CopyBlock';
import { INSTALL_COMMANDS, LINKS } from '../data/links';

const FAQ_ITEMS = [
  {
    q: 'ظهر لي خطأ EACCES أو Permission Denied أثناء التثبيت',
    a: 'يحدث هذا عادةً إذا كنت تشغّل npm install داخل مجلد /sdcard أو Download مباشرة. انقل المجلد إلى مسار Termux الداخلي (~) عبر الأمر cp -r /sdcard/Download/atheer-bot ~ && cd ~/atheer-bot ثم أعد التثبيت.',
  },
  {
    q: 'ينقطع اتصال البوت عند قفل شاشة الهاتف أو تصغير Termux',
    a: 'شغّل الأمر termux-wake-lock داخل Termux، ثم ادخل إعدادات هاتفك ← التطبيقات ← Termux ← البطارية ← اختر "غير مقيّد / Unrestricted". وإذا أردت تشغيلاً دائماً 24/7 بدون استهلاك بطارية هاتفك، انقله مجاناً لأحد السيرفرات في صفحة الاستضافة.',
  },
  {
    q: 'كيف أعيد ربط البوت برقم واتساب جديد أو عند تعلّق الجلسة؟',
    a: 'أوقف البوت (CTRL + C) ثم احذف مجلد الجلسة فقط وأعد التشغيل بالأمر: rm -rf ملف_الاتصال && npm start — سيطلب منك رقم الهاتف ويعطيك كود ربط جديد فوراً.',
  },
];

export function TermuxPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showManualInstall, setShowManualInstall] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Page Header */}
      <header className="mb-10 border-b border-slate-800/80 pb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 px-3 py-1 text-xs font-semibold text-[#00E5FF]">
          <Smartphone className="h-3.5 w-3.5" />
          <span>دليل المبتدئين الشامل — أندرويد</span>
        </div>
        <h1 className="font-display text-3xl font-black text-white sm:text-4xl">
          تثبيت وتشغيل بوت أثير على Termux من الصفر
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          6 خطوات قصيرة ومباشرة بدون أي تطويل — كل أمر جاهز للنسخ بضغطة واحدة على هاتفك.
          الوقت المتوقع من البداية حتى تشغيل البوت: <strong className="text-white">دقيقتان فقط</strong>.
        </p>
      </header>

      {/* 6 Numbered Steps */}
      <div className="space-y-6">
        {/* Step 01 */}
        <article className="rounded-2xl border border-slate-800/90 bg-[#0B111C] p-5 sm:p-7">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 font-mono text-sm font-bold text-[#00E5FF]">
              01
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-xl font-extrabold text-white">
                تحميل تطبيق Termux الصحيح (مهم جداً)
              </h2>

              <div className="mt-3 flex items-start gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-amber-100">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <p className="leading-relaxed">
                  <strong className="font-bold text-amber-300">
                    تنبيه: لا تحمّل Termux من{' '}
                    <span dir="ltr" className="inline-block">
                      Google Play
                    </span>
                    !
                  </strong>{' '}
                  النسخة الموجودة في متجر Play قديمة ومتوقفة وستسبب أخطاء عند تثبيت المكتبات. حمّل النسخة
                  الرسمية المجانية من{' '}
                  <strong dir="ltr" className="inline-block">
                    F-Droid
                  </strong>{' '}
                  مباشرة.
                </p>
              </div>

              <div className="mt-4">
                <a
                  href={LINKS.fdroidTermux}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#00E5FF] px-5 py-2.5 text-sm font-extrabold text-[#05080F] transition-colors hover:bg-[#3AEBFF]"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  <span>
                    تحميل Termux من{' '}
                    <span dir="ltr" className="inline-block">
                      F-Droid
                    </span>
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Step 02 */}
        <article className="rounded-2xl border border-slate-800/90 bg-[#0B111C] p-5 sm:p-7">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 font-mono text-sm font-bold text-[#00E5FF]">
              02
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-xl font-extrabold text-white">
                تحديث Termux وتثبيت Node.js و Git
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                افتح تطبيق Termux والصق هذا الأمر واضغط Enter (إذا سألك أي سؤال اضغط{' '}
                <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-white">Enter</code>{' '}
                أو <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-white">Y</code>):
              </p>
              <div className="mt-4">
                <CopyBlock
                  label="الخطوة 2 — تثبيت المتطلبات الأساسية"
                  code={INSTALL_COMMANDS.termuxPrereqs}
                />
              </div>
            </div>
          </div>
        </article>

        {/* Step 03 */}
        <article className="rounded-2xl border border-slate-800/90 bg-[#0B111C] p-5 sm:p-7">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 font-mono text-sm font-bold text-[#00E5FF]">
              03
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-xl font-extrabold text-white">
                تحميل وتثبيت بوت أثير بأمر واحد
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                انسخ هذا الأمر — سيقوم بتحميل البوت وتثبيت مكتباته الست الخفيفة تلقائياً في ثوانٍ:
              </p>
              <div className="mt-4">
                <CopyBlock
                  label="التثبيت التلقائي الشامل (الموصى به)"
                  code={INSTALL_COMMANDS.universal}
                  accent="emerald"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowManualInstall((v) => !v)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 transition-colors hover:text-[#00E5FF] cursor-pointer"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${showManualInstall ? 'rotate-180' : ''}`}
                />
                <span>أو عرض أمر التثبيت اليدوي المختصر (Git Clone)</span>
              </button>

              {showManualInstall && (
                <div className="mt-3 space-y-3">
                  <CopyBlock
                    label="التثبيت اليدوي المختصر"
                    code={INSTALL_COMMANDS.termuxManualClone}
                    compact
                  />
                  <CopyBlock
                    label="أو الأمر الشامل في سطر واحد من الصفر للتشغيل"
                    code={INSTALL_COMMANDS.termuxManualOneLiner}
                    compact
                  />
                </div>
              )}
            </div>
          </div>
        </article>

        {/* Step 04 */}
        <article className="rounded-2xl border border-slate-800/90 bg-[#0B111C] p-5 sm:p-7">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 font-mono text-sm font-bold text-[#00E5FF]">
              04
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-xl font-extrabold text-white">
                ضبط رقمك وإعداداتك في 15 ثانية (بدون تعديل ملفات)
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                شغّل معالج الإعداد التفاعلي المدمج في أثير:
              </p>
              <div className="mt-4">
                <CopyBlock label="تشغيل معالج الإعداد السريع" code={INSTALL_COMMANDS.setupWizard} />
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-[#070B12] p-3.5 text-xs text-slate-300">
                  <span className="font-bold text-white">1. رقم الأونر:</span> اكتب رقمك بالصيغة الدولية بدون{' '}
                  <code className="font-mono text-[#00E5FF]">+</code> مثل{' '}
                  <code className="font-mono text-emerald-400">213555000000</code>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#070B12] p-3.5 text-xs text-slate-300">
                  <span className="font-bold text-white">2. البريفكس:</span> اضغط{' '}
                  <code className="font-mono text-[#00E5FF]">Enter</code> مباشرة لاعتماد النقطة{' '}
                  <code className="font-mono text-emerald-400">.</code>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#070B12] p-3.5 text-xs text-slate-300">
                  <span className="font-bold text-white">3. ثيم التيرمنال:</span> اختر رقماً من{' '}
                  <code className="font-mono text-[#00E5FF]">1</code> إلى{' '}
                  <code className="font-mono text-[#00E5FF]">5</code> (Cyber / Matrix / Crimson / Gold / Stealth)
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#070B12] p-3.5 text-xs text-slate-300">
                  <span className="font-bold text-white">4. إخفاء اللوق:</span> اكتب{' '}
                  <code className="font-mono text-emerald-400">y</code> لتقليل الضوضاء وتسريع العرض
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-slate-800/80 bg-[#070B12] p-3.5">
                <p className="mb-2 text-xs text-slate-400">
                  خيار بديل: إذا أردت تعديل ملف الإعدادات يدوياً داخل Termux:
                </p>
                <CopyBlock code={INSTALL_COMMANDS.nanoConfig} compact />
              </div>
            </div>
          </div>
        </article>

        {/* Step 05 */}
        <article className="rounded-2xl border border-slate-800/90 bg-[#0B111C] p-5 sm:p-7">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 font-mono text-sm font-bold text-[#00E5FF]">
              05
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-xl font-extrabold text-white">
                تشغيل البوت وربط واتساب (Pairing Code)
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                شغّل البوت بهذا الأمر:
              </p>
              <div className="mt-4">
                <CopyBlock label="تشغيل أثير" code={INSTALL_COMMANDS.startBot} accent="emerald" />
              </div>

              <div className="mt-4 rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4">
                <div className="mb-2.5 flex items-center gap-2 text-sm font-bold text-emerald-300">
                  <KeyRound className="h-4 w-4" />
                  <span>طريقة الربط في 10 ثوانٍ:</span>
                </div>
                <ol className="space-y-1.5 text-sm text-slate-200">
                  <li>1. سيطلب التيرمنال رقم هاتف البوت (بدون <code className="font-mono">+</code>) ثم يطبع لك كوداً من 8 أحرف.</li>
                  <li>
                    2. افتح تطبيق <strong>واتساب</strong> ← <strong>الأجهزة المرتبطة</strong> ←{' '}
                    <strong>ربط جهاز</strong> ← <strong>الربط برقم الهاتف</strong>.
                  </li>
                  <li>3. أدخل الكود المكوّن من 8 أحرف — مبروك، بوت أثير متصل وشغال فوراً.</li>
                </ol>
              </div>
            </div>
          </div>
        </article>

        {/* Step 06 */}
        <article className="rounded-2xl border border-slate-800/90 bg-[#0B111C] p-5 sm:p-7">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 font-mono text-sm font-bold text-[#00E5FF]">
              06
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-xl font-extrabold text-white">
                إبقاء البوت شغالاً في الخلفية على الهاتف
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                لمنع أندرويد من إيقاف Termux عند قفل الشاشة، فعّل قفل اليقظة بهذا الأمر ثم عطّل
                &quot;تحسين البطارية&quot; لتطبيق Termux من إعدادات الهاتف:
              </p>
              <div className="mt-4">
                <CopyBlock label="تفعيل التشغيل المستمر في الخلفية" code={INSTALL_COMMANDS.wakeLock} />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#070B12] p-4">
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <BatteryCharging className="h-5 w-5 shrink-0 text-emerald-400" />
                  <span>تريد تشغيل البوت 24/7 حتى وهاتفك مطفأ وبدون استهلاك البطارية؟</span>
                </div>
                <Link
                  to="/hosting"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#00E5FF] hover:text-[#66F0FF]"
                >
                  <span>انقله لاستضافة مجانية 24/7</span>
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* ── Dedicated MT Manager Beginner Card ── */}
      <section className="mt-10 rounded-2xl border border-[#00E5FF]/30 bg-[#0B111C] p-5 sm:p-7">
        <div className="mb-5 flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00E5FF]/35 bg-[#00E5FF]/10 text-[#00E5FF]">
            <FolderOpen className="h-5 w-5" />
          </div>
          <div>
            <span className="font-mono text-xs font-semibold text-[#00E5FF]">
              // ANDROID VISUAL FILE EDITOR
            </span>
            <h2 className="mt-1 font-display text-xl font-black text-white sm:text-2xl">
              تعديل ملف config.js بسهولة عبر تطبيق MT Manager (للأندرويد)
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              إذا كنت تفضّل تعديل الملفات بشكل مرئي من مدير ملفات بدل محرر التيرمنال، لديك طريقتان سهلتان:
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Option 1 */}
          <div className="rounded-xl border border-emerald-500/30 bg-[#070B12] p-5">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              <span>1. الأسهل بدون أي تطبيق إضافي</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              شغّل الأمر <code className="font-mono text-white">npm run setup</code> داخل Termux
              ليطلب رقمك ويحفظه تلقائياً داخل ملف الإعدادات في 15 ثانية دون الحاجة لفتح أي ملف.
            </p>
            <div className="mt-4">
              <CopyBlock code={INSTALL_COMMANDS.setupWizard} compact accent="emerald" />
            </div>
          </div>

          {/* Option 2 */}
          <div className="rounded-xl border border-slate-800 bg-[#070B12] p-5">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#00E5FF]">
              <Terminal className="h-4 w-4" />
              <span>2. التعديل المرئي عبر MT Manager</span>
            </div>
            <ol className="space-y-2 text-sm leading-relaxed text-slate-300">
              <li>
                1. حمّل ملف{' '}
                <a href={LINKS.latestZip} className="font-mono text-[#00E5FF] underline underline-offset-4">
                  atheer-bot-v2.0.0.zip
                </a>{' '}
                وفك ضغطه في المجلد <code className="font-mono text-white">Download/atheer-bot</code> عبر MT Manager.
              </li>
              <li>
                2. افتح المسار{' '}
                <code className="font-mono text-white">accounts/atheer/core/config.js</code> بضغطة واحدة،
                وعدّل سطر <code className="font-mono text-emerald-400">owner</code> برقمك ثم اضغط حفظ (Save).
              </li>
              <li>
                3. افتح Termux وامنحه صلاحية التخزين ثم انسخ المجلد لمسار Termux الداخلي وشغّله:
              </li>
            </ol>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <CopyBlock
            label="أولاً: منح Termux صلاحية الوصول للتخزين (مرة واحدة فقط)"
            code={INSTALL_COMMANDS.mtManagerStorage}
            compact
          />
          <CopyBlock
            label="ثانياً: نسخ المجلد لمسار Termux الداخلي (~) والتثبيت والتشغيل"
            code={INSTALL_COMMANDS.mtManagerCopyAndRun}
            accent="cyan"
          />
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100 sm:text-sm">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <p>
            <strong className="font-bold text-amber-300">مهم جداً:</strong> النسخ إلى مسار{' '}
            <code className="font-mono text-white">~</code> ضروري لأن أمر{' '}
            <code className="font-mono text-white">npm install</code> يفشل عند تشغيله مباشرة داخل{' '}
            <code className="font-mono text-white">/sdcard</code> بسبب قيود نظام الروابط الرمزية (symlinks) في أندرويد.
          </p>
        </div>
      </section>

      {/* ── Compact 3-Question FAQ Accordion ── */}
      <section className="mt-12">
        <div className="mb-5 flex items-center gap-2.5">
          <HelpCircle className="h-5 w-5 text-[#00E5FF]" />
          <h2 className="font-display text-2xl font-black text-white">
            حل المشاكل الشائعة (FAQ مختصر)
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0B111C]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-3.5 text-right text-sm font-bold text-white transition-colors hover:bg-[#0F1725] cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                      isOpen ? 'rotate-180 text-[#00E5FF]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-800/80 px-5 py-4 text-sm leading-relaxed text-slate-300">
                    <p>{item.a}</p>
                    {idx === 2 && (
                      <div className="mt-3">
                        <CopyBlock code={INSTALL_COMMANDS.resetSession} compact />
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
