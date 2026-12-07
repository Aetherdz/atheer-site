export const LINKS = {
  githubRepo: 'https://github.com/Aetherdz/atheer-bot',
  githubIssues: 'https://github.com/Aetherdz/atheer-bot/issues',
  latestZip: 'https://github.com/Aetherdz/atheer-bot/releases/download/v2.1.0/atheer-bot-v2.1.0.zip',
  readyZip: 'https://github.com/Aetherdz/atheer-bot/releases/download/v2.1.0/atheer-bot-v2.1.0-ready.zip',
  installScriptUrl: 'https://atheer-bot.vercel.app/install.sh',
  releasesPage: 'https://github.com/Aetherdz/atheer-bot/releases',
  fdroidTermux: 'https://f-droid.org/packages/com.termux/',
  contactEmail: 'arthur_exe@proton.me',
  contactMailto: 'mailto:arthur_exe@proton.me?subject=Atheer%20Bot%20Suggestion%20%2F%20Issue',
  contactPhoneDisplay: '+213 779 50 27 39',
  contactWhatsapp: 'https://wa.me/213779502739',
} as const;

export const INSTALL_COMMANDS = {
  universal: 'curl -fsSL https://atheer-bot.vercel.app/install.sh | bash',
  runDirect: 'cd atheer-bot && node .',
  termuxPrereqs: 'pkg update -y && pkg upgrade -y && pkg install -y nodejs-lts git curl',
  termuxManualOneLiner:
    'pkg update -y && pkg install -y nodejs-lts git && git clone https://github.com/Aetherdz/atheer-bot && cd atheer-bot && npm install --omit=dev && node .',
  termuxManualClone:
    'git clone https://github.com/Aetherdz/atheer-bot && cd atheer-bot && npm install --omit=dev',
  setupWizard: 'cd atheer-bot && npm run setup',
  nanoConfig: 'nano accounts/atheer/core/config.js',
  startBot: 'cd atheer-bot && node .',
  wakeLock: 'termux-wake-lock',
  resetSession: 'rm -rf ملف_الاتصال && node .',
  mtManagerStorage: 'termux-setup-storage',
  mtManagerCopyAndRun:
    'cp -r /sdcard/Download/atheer-bot ~ && cd ~/atheer-bot && npm install --omit=dev && node .',
} as const;
