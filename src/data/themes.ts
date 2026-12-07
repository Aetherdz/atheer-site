export interface TerminalTheme {
  id: 'cyber' | 'matrix' | 'crimson' | 'gold' | 'stealth';
  index: number;
  label: string;
  themeName: string;
  accent: string;
  borderTop: string;
  borderMid: string;
  borderBottom: string;
  barLeft: string;
  barRight: string;
  subtitleColor: string;
  subtitle: string;
  palette: [string, string, string, string, string, string];
  boxChars: {
    tl: string;
    tr: string;
    ml: string;
    mr: string;
    bl: string;
    br: string;
    h: string;
    v: string;
  };
}

export const ASCII_LOGO_LINES = [
  '  █████╗ ████████╗██╗  ██╗███████╗███████╗██████╗ ',
  ' ██╔══██╗╚══██╔══╝██║  ██║██╔════╝██╔════╝██╔══██╗',
  ' ███████║   ██║   ███████║█████╗  █████╗  ██████╔╝',
  ' ██╔══██║   ██║   ██╔══██║██╔══╝  ██╔══╝  ██╔══██╗',
  ' ██║  ██║   ██║   ██║  ██║███████╗███████╗██║  ██║',
  ' ╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚══════╝╚══════╝╚═╝  ╚═╝',
] as const;

export const TERMINAL_THEMES: TerminalTheme[] = [
  {
    id: 'cyber',
    index: 1,
    label: 'Cyber',
    themeName: 'Atheer Cyber',
    accent: '#00E5FF',
    borderTop: '#00E5FF',
    borderMid: '#4EA8DE',
    borderBottom: '#38BDF8',
    barLeft: '#00BBF9',
    barRight: '#38BDF8',
    subtitleColor: '#E0FBFC',
    subtitle: 'ATHEER SYSTEM  ·  HIGH-SPEED GUARD ENGINE  ·  v2.0',
    palette: ['#00F5D4', '#00E5FF', '#00BBF9', '#38BDF8', '#4EA8DE', '#00E5FF'],
    boxChars: { tl: '╭', tr: '╮', ml: '├', mr: '┤', bl: '╰', br: '╯', h: '─', v: '│' },
  },
  {
    id: 'matrix',
    index: 2,
    label: 'Matrix',
    themeName: 'Atheer Matrix',
    accent: '#00FF9D',
    borderTop: '#00FF9D',
    borderMid: '#00CC7A',
    borderBottom: '#00995C',
    barLeft: '#00CC7A',
    barRight: '#00CC7A',
    subtitleColor: '#B8FFE3',
    subtitle: '[ ATHEER :: MATRIX DEFENSE GRID :: ZERO LATENCY ]',
    palette: ['#00FF9D', '#00E68A', '#00CC7A', '#00B36B', '#00995C', '#00FF9D'],
    boxChars: { tl: '╔', tr: '╗', ml: '╠', mr: '╣', bl: '╚', br: '╝', h: '═', v: '║' },
  },
  {
    id: 'crimson',
    index: 3,
    label: 'Crimson',
    themeName: 'Atheer Crimson',
    accent: '#FF3366',
    borderTop: '#FF3366',
    borderMid: '#FF4D6D',
    borderBottom: '#FF8585',
    barLeft: '#FF3366',
    barRight: '#FF3366',
    subtitleColor: '#FFE5EC',
    subtitle: 'ATHEER SHIELD  //  ACTIVE ANTI-SPAM & GROUP GUARD',
    palette: ['#FF1E56', '#FF3366', '#FF4D6D', '#FF6B6B', '#FF8585', '#FFA3A3'],
    boxChars: { tl: '┏', tr: '┓', ml: '┣', mr: '┫', bl: '┗', br: '┛', h: '━', v: '┃' },
  },
  {
    id: 'gold',
    index: 4,
    label: 'Gold',
    themeName: 'Atheer Royal Gold',
    accent: '#FFD166',
    borderTop: '#FFD166',
    borderMid: '#F4A261',
    borderBottom: '#E76F51',
    barLeft: '#FFD166',
    barRight: '#FFD166',
    subtitleColor: '#FFF3D6',
    subtitle: 'A T H E E R   E D I T I O N   ·   G R O U P   C O R E',
    palette: ['#FFE699', '#FFD166', '#FFC233', '#F4A261', '#E76F51', '#FFD166'],
    boxChars: { tl: '╭', tr: '╮', ml: '├', mr: '┤', bl: '╰', br: '╯', h: '─', v: '│' },
  },
  {
    id: 'stealth',
    index: 5,
    label: 'Stealth',
    themeName: 'Atheer Stealth',
    accent: '#E2E8F0',
    borderTop: '#64748B',
    borderMid: '#475569',
    borderBottom: '#64748B',
    barLeft: '#64748B',
    barRight: '#64748B',
    subtitleColor: '#E2E8F0',
    subtitle: 'ATHEER // MINIMAL STEALTH RUNTIME // v2.0',
    palette: ['#F8FAFC', '#E2E8F0', '#CBD5E1', '#94A3B8', '#CBD5E1', '#F8FAFC'],
    boxChars: { tl: '┌', tr: '┐', ml: '├', mr: '┤', bl: '└', br: '┘', h: '─', v: '│' },
  },
];
