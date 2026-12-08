export const ALTARE = {
  url: 'https://altare.gg',
  /** Direct dashboard + registration entry points. */
  consoleUrl: 'https://console.altare.gg',
  registerUrl: 'https://console.altare.gg/register',
  /** Placeholder shape shown in the UI - the real value is per server. */
  sshExample: 'ssh root@sg-xxxxx.altare.global -p 25505',
  commands: {
    /** One-time SSH client install inside Termux. */
    termuxSsh: 'pkg update && pkg install -y openssh',
    /** Ubuntu prep: curl, unzip, tmux and Node.js 22 in one line. */
    prep:
      'apt update && apt install -y curl unzip ca-certificates tmux && curl -fsSL https://deb.nodesource.com/setup_22.x | bash - && apt install -y nodejs',
    /** Ready bundle installer (pre-packaged modules). */
    install: 'curl -fsSL https://atheer-bot.vercel.app/install.sh | bash',
    /** Start the 24/7 background session. */
    tmuxNew: 'tmux new -s atheer',
    runBot: 'cd /root/atheer-bot && node .',
    /** Browser-only path: unpack the ZIP then run it detached. */
    unzipAndRun:
      'cd /root && unzip -o atheer-bot-*.zip && tmux new -s atheer "cd /root/atheer-bot && node ."',
    /** Daily control. */
    attach: 'tmux attach -t atheer',
    kill: 'tmux kill-session -t atheer',
  },
} as const;
