export type ThemeName = 
  | 'default-blue'
  | 'purple-neon'
  | 'emerald-green'
  | 'orange-sunset'
  | 'cyberpunk'
  | 'ocean'
  | 'royal-gold'
  | 'crimson-red'
  | 'minimal-white'
  | 'github-dark'
  | 'material-design'
  | 'matrix'
  | 'mocha-brown';

export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
  primary: string;
  primaryForeground: string;
  accent: string;
  bgPrimary: string;
  bgSecondary: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  cardBg: string;
  cardBorder: string;
}

export interface ThemeConfig {
  name: ThemeName;
  displayName: string;
  light: ThemeColors;
  dark: ThemeColors;
}
