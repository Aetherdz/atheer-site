import { useMemo, useState } from 'react';
import { Code2, Download, FileCode, Sliders } from 'lucide-react';
import { CopyBlock } from './CopyBlock';

function sanitizePhone(value: string): string {
  return value.replace(/[^0-9]/g, '');
}

function sanitizeCode(value: string): string {
  return value
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 8);
}

export function ConfigGenerator() {
  const [ownerRaw, setOwnerRaw] = useState('213555000000');
  const [pairingPhoneRaw, setPairingPhoneRaw] = useState('');
  const [pairingCodeRaw, setPairingCodeRaw] = useState('ATHEER01');
  const [prefix, setPrefix] = useState('.');
  const [outputTab, setOutputTab] = useState<'env' | 'config'>('env');

  const owner = sanitizePhone(ownerRaw);
  const pairingPhone = sanitizePhone(pairingPhoneRaw);
  const pairingCode = sanitizeCode(pairingCodeRaw);
  const cleanPrefix = prefix.trim() || '.';

  const configJsContent = useMemo(() => {
    return `let prefix = process.env.BOT_PREFIX || '${cleanPrefix.replace(/'/g, "\\'")}';

// إعدادات أثير الأساسية (Atheer Config v2.0)
// تم توليده عبر موقع أثير الرسمي — جاهز للصق في accounts/atheer/core/config.js
const config = {
    botName: 'Atheer',
    version: '2.0.0',

    // رقم الأونر بصيغة دولية بدون علامة +
    owner: process.env.OWNER_NUMBER || '${owner}',

    defaultPrefix: '${cleanPrefix.replace(/'/g, "\\'")}',

    // اختياري: اتركهما فارغين ليطلبهم البوت تلقائياً في الكونسول
    pairing: {
        phone: process.env.PAIRING_PHONE || '${pairingPhone}',
        code: process.env.PAIRING_CODE || '${pairingCode}',
    },

    botState: {
        bot: "on",
        mode: "off",
    },

    get prefix() {
        return prefix;
    },

    set prefix(newPrefix) {
        if (typeof newPrefix === 'string') {
            prefix = newPrefix;
        }
    },

    allowedGroups: [],

    messages: {
        error: 'حدث خطأ أثناء تنفيذ الأمر',
        noPermission: 'ليس لديك صلاحية لاستخدام هذا الأمر',
        groupOnly: 'هذا الأمر متاح فقط في المجموعات',
        ownerOnly: 'هذا الأمر متاح فقط للنخبة',
        notAllowedGroup: 'عذراً، البوت لا يعمل في هذه المجموعة',
    },

    colors: {
        success: '\\x1b[38;2;52;211;153m',
        error:   '\\x1b[38;2;248;113;113m',
        info:    '\\x1b[38;2;56;189;248m',
        warn:    '\\x1b[38;2;251;191;36m',
        reset:   '\\x1b[0m',
    },
};

export default config;`;
  }, [owner, pairingPhone, pairingCode, cleanPrefix]);

  const envContent = useMemo(() => {
    const lines = [
      `OWNER_NUMBER=${owner || '213555000000'}`,
      `BOT_PREFIX=${cleanPrefix}`,
    ];
    if (pairingPhone) {
      lines.push(`PAIRING_PHONE=${pairingPhone}`);
    } else {
      lines.push(`PAIRING_PHONE=213555000000`);
    }
    if (pairingCode) {
      lines.push(`PAIRING_CODE=${pairingCode}`);
    }
    return lines.join('\n');
  }, [owner, pairingPhone, pairingCode, cleanPrefix]);

  const handleDownloadConfig = () => {
    const blob = new Blob([configJsContent], { type: 'text/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'config.js';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="config-generator"
      className="rounded-2xl border border-slate-800/90 bg-[#0B111C] p-5 sm:p-7"
    >
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/25 bg-[#00E5FF]/10 px-3 py-1 text-xs font-semibold text-[#00E5FF]">
            <Sliders className="h-3.5 w-3.5" />
            <span>أداة فورية للمبتدئين</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            مولّد ملف config.js ومتغيرات البيئة السريع
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            أدخل رقمك فقط وسنجهّز لك ملف <code className="font-mono text-slate-200">config.js</code>{' '}
            سليماً 100% بدون أخطاء برمجية، أو متغيرات Startup جاهزة للصق في أي استضافة.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadConfig}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/12 px-4 py-2 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20 cursor-pointer"
        >
          <Download className="h-4 w-4" />
          <span>تنزيل ملف config.js جاهز</span>
        </button>
      </div>

      {/* Inputs Grid */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="owner-input" className="mb-1.5 block text-xs font-semibold text-slate-300">
            رقم الأونر (بدون علامة +)
          </label>
          <input
            id="owner-input"
            type="text"
            dir="ltr"
            inputMode="numeric"
            value={ownerRaw}
            onChange={(e) => setOwnerRaw(e.target.value)}
            placeholder="213555000000"
            className="w-full rounded-xl border border-slate-700/80 bg-[#05080F] px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-slate-600 focus:border-[#00E5FF] focus:outline-none"
          />
          <p className="mt-1 text-[11px] text-slate-500">
            يُزال أي رمز أو مسافة تلقائياً: <span className="font-mono text-slate-300">{owner || 'فارغ'}</span>
          </p>
        </div>

        <div>
          <label htmlFor="bot-phone-input" className="mb-1.5 block text-xs font-semibold text-slate-300">
            رقم هاتف البوت (اختياري)
          </label>
          <input
            id="bot-phone-input"
            type="text"
            dir="ltr"
            inputMode="numeric"
            value={pairingPhoneRaw}
            onChange={(e) => setPairingPhoneRaw(e.target.value)}
            placeholder="اتركه فارغاً أو أدخل الرقم"
            className="w-full rounded-xl border border-slate-700/80 bg-[#05080F] px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-slate-600 focus:border-[#00E5FF] focus:outline-none"
          />
          <p className="mt-1 text-[11px] text-slate-500">
            لتوليد كود الربط تلقائياً على الاستضافة بدون كتابة في الكونسول
          </p>
        </div>

        <div>
          <label htmlFor="pairing-code-input" className="mb-1.5 block text-xs font-semibold text-slate-300">
            كود ربط مخصص (8 أحرف، اختياري)
          </label>
          <input
            id="pairing-code-input"
            type="text"
            dir="ltr"
            maxLength={8}
            value={pairingCodeRaw}
            onChange={(e) => setPairingCodeRaw(e.target.value)}
            placeholder="ATHEER01"
            className="w-full rounded-xl border border-slate-700/80 bg-[#05080F] px-3.5 py-2.5 font-mono text-sm uppercase text-white placeholder:text-slate-600 focus:border-[#00E5FF] focus:outline-none"
          />
          <p className="mt-1 text-[11px] text-slate-500">
            أحرف إنجليزية وأرقام فقط (مثال: ATHEER01)
          </p>
        </div>

        <div>
          <label htmlFor="prefix-input" className="mb-1.5 block text-xs font-semibold text-slate-300">
            البريفكس (بادئة الأوامر)
          </label>
          <input
            id="prefix-input"
            type="text"
            dir="ltr"
            maxLength={3}
            value={prefix}
            onChange={(e) => setPrefix(e.target.value)}
            placeholder="."
            className="w-full rounded-xl border border-slate-700/80 bg-[#05080F] px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-slate-600 focus:border-[#00E5FF] focus:outline-none"
          />
          <p className="mt-1 text-[11px] text-slate-500">
            الافتراضي نقطة <code className="font-mono text-slate-300">.</code> مثل <code className="font-mono text-slate-300">.اوامر</code>
          </p>
        </div>
      </div>

      {/* Output Mode Switcher */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setOutputTab('env')}
          className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
            outputTab === 'env'
              ? 'border-[#00E5FF]/50 bg-[#00E5FF]/12 text-[#00E5FF]'
              : 'border-slate-800 bg-[#070B12] text-slate-400 hover:text-slate-200'
          }`}
        >
          <Code2 className="h-4 w-4" />
          <span>متغيرات البيئة (الأسرع في Startup)</span>
        </button>

        <button
          type="button"
          onClick={() => setOutputTab('config')}
          className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
            outputTab === 'config'
              ? 'border-[#00E5FF]/50 bg-[#00E5FF]/12 text-[#00E5FF]'
              : 'border-slate-800 bg-[#070B12] text-slate-400 hover:text-slate-200'
          }`}
        >
          <FileCode className="h-4 w-4" />
          <span>ملف accounts/atheer/core/config.js الكامل</span>
        </button>
      </div>

      {outputTab === 'env' ? (
        <CopyBlock
          label="متغيرات البيئة الجاهزة للنسخ (Startup / Variables)"
          code={envContent}
          multiline
          accent="emerald"
        />
      ) : (
        <CopyBlock
          label="accounts/atheer/core/config.js"
          code={configJsContent}
          multiline
          accent="cyan"
        />
      )}
    </section>
  );
}
