export const LINKS = {
  githubRepo: 'https://github.com/Aetherdz/atheer-bot',
  latestZip: 'https://github.com/Aetherdz/atheer-bot/releases/download/v2.0.0/atheer-bot-v2.0.0.zip',
  releasesPage: 'https://github.com/Aetherdz/atheer-bot/releases',
  fdroidTermux: 'https://f-droid.org/packages/com.termux/',
} as const;

export const INSTALL_COMMANDS = {
  universal: 'curl -fsSL https://raw.githubusercontent.com/Aetherdz/atheer-bot/main/install.sh | bash',
  termuxPrereqs: 'pkg update -y && pkg upgrade -y && pkg install -y nodejs-lts git curl',
  termuxManualOneLiner:
    'pkg update -y && pkg install -y nodejs-lts git && git clone https://github.com/Aetherdz/atheer-bot && cd atheer-bot && npm install --omit=dev && npm run setup && npm start',
  termuxManualClone:
    'git clone https://github.com/Aetherdz/atheer-bot && cd atheer-bot && npm install --omit=dev',
  setupWizard: 'cd atheer-bot && npm run setup',
  nanoConfig: 'nano accounts/atheer/core/config.js',
  startBot: 'npm start',
  wakeLock: 'termux-wake-lock',
  resetSession: 'rm -rf ملف_الاتصال && npm start',
  mtManagerStorage: 'termux-setup-storage',
  mtManagerCopyAndRun:
    'cp -r /sdcard/Download/atheer-bot ~ && cd ~/atheer-bot && npm install --omit=dev && npm start',
} as const;
