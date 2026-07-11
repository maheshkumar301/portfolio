import { ThemeConfig, ThemeName } from '../types/theme';

export const themes: Record<ThemeName, ThemeConfig> = {
  'default-blue': {
    name: 'default-blue',
    displayName: 'Default Blue',
    light: {
      primary: '#3B82F6',
      primaryForeground: '#ffffff',
      accent: '#6366F1',
      bgPrimary: '#ffffff',
      bgSecondary: '#f3f4f6',
      textPrimary: '#111827',
      textSecondary: '#4b5563',
      border: '#e5e7eb',
      cardBg: 'rgba(255, 255, 255, 0.7)',
      cardBorder: 'rgba(255, 255, 255, 0.2)'
    },
    dark: {
      primary: '#3B82F6',
      primaryForeground: '#ffffff',
      accent: '#6366F1',
      bgPrimary: '#0f172a',
      bgSecondary: '#1e293b',
      textPrimary: '#f8fafc',
      textSecondary: '#cbd5e1',
      border: '#334155',
      cardBg: 'rgba(30, 41, 59, 0.7)',
      cardBorder: 'rgba(255, 255, 255, 0.1)'
    }
  },
  'purple-neon': {
    name: 'purple-neon',
    displayName: 'Purple Neon',
    light: {
      primary: '#A855F7',
      primaryForeground: '#ffffff',
      accent: '#EC4899',
      bgPrimary: '#faf5ff',
      bgSecondary: '#f3e8ff',
      textPrimary: '#1e1b4b',
      textSecondary: '#4c1d95',
      border: '#e9d5ff',
      cardBg: 'rgba(255, 255, 255, 0.7)',
      cardBorder: 'rgba(168, 85, 247, 0.2)'
    },
    dark: {
      primary: '#A855F7',
      primaryForeground: '#ffffff',
      accent: '#EC4899',
      bgPrimary: '#2e1065',
      bgSecondary: '#3b0764',
      textPrimary: '#faf5ff',
      textSecondary: '#d8b4fe',
      border: '#581c87',
      cardBg: 'rgba(59, 7, 100, 0.7)',
      cardBorder: 'rgba(168, 85, 247, 0.3)'
    }
  },
  'emerald-green': {
    name: 'emerald-green',
    displayName: 'Emerald Green',
    light: {
      primary: '#10B981',
      primaryForeground: '#ffffff',
      accent: '#34D399',
      bgPrimary: '#f0fdf4',
      bgSecondary: '#dcfce7',
      textPrimary: '#064e3b',
      textSecondary: '#065f46',
      border: '#bbf7d0',
      cardBg: 'rgba(255, 255, 255, 0.8)',
      cardBorder: 'rgba(16, 185, 129, 0.2)'
    },
    dark: {
      primary: '#10B981',
      primaryForeground: '#ffffff',
      accent: '#34D399',
      bgPrimary: '#022c22',
      bgSecondary: '#064e3b',
      textPrimary: '#f0fdf4',
      textSecondary: '#a7f3d0',
      border: '#065f46',
      cardBg: 'rgba(2, 44, 34, 0.8)',
      cardBorder: 'rgba(16, 185, 129, 0.3)'
    }
  },
  'orange-sunset': {
    name: 'orange-sunset',
    displayName: 'Orange Sunset',
    light: {
      primary: '#F97316',
      primaryForeground: '#ffffff',
      accent: '#EF4444',
      bgPrimary: '#fff7ed',
      bgSecondary: '#ffedd5',
      textPrimary: '#431407',
      textSecondary: '#7c2d12',
      border: '#fed7aa',
      cardBg: 'rgba(255, 255, 255, 0.8)',
      cardBorder: 'rgba(249, 115, 22, 0.2)'
    },
    dark: {
      primary: '#F97316',
      primaryForeground: '#ffffff',
      accent: '#EF4444',
      bgPrimary: '#431407',
      bgSecondary: '#7c2d12',
      textPrimary: '#fff7ed',
      textSecondary: '#fed7aa',
      border: '#9a3412',
      cardBg: 'rgba(67, 20, 7, 0.8)',
      cardBorder: 'rgba(249, 115, 22, 0.3)'
    }
  },
  'cyberpunk': {
    name: 'cyberpunk',
    displayName: 'Cyberpunk',
    light: {
      primary: '#EC4899',
      primaryForeground: '#ffffff',
      accent: '#06B6D4',
      bgPrimary: '#fdf2f8',
      bgSecondary: '#fce7f3',
      textPrimary: '#831843',
      textSecondary: '#9d174d',
      border: '#fbcfe8',
      cardBg: 'rgba(255, 255, 255, 0.8)',
      cardBorder: 'rgba(236, 72, 153, 0.2)'
    },
    dark: {
      primary: '#EC4899',
      primaryForeground: '#ffffff',
      accent: '#06B6D4',
      bgPrimary: '#000000',
      bgSecondary: '#111827',
      textPrimary: '#fdf2f8',
      textSecondary: '#fbcfe8',
      border: '#374151',
      cardBg: 'rgba(17, 24, 39, 0.8)',
      cardBorder: 'rgba(236, 72, 153, 0.3)'
    }
  },
  'ocean': {
    name: 'ocean',
    displayName: 'Ocean',
    light: {
      primary: '#0EA5E9',
      primaryForeground: '#ffffff',
      accent: '#06B6D4',
      bgPrimary: '#f0f9ff',
      bgSecondary: '#e0f2fe',
      textPrimary: '#082f49',
      textSecondary: '#0c4a6e',
      border: '#bae6fd',
      cardBg: 'rgba(255, 255, 255, 0.8)',
      cardBorder: 'rgba(14, 165, 233, 0.2)'
    },
    dark: {
      primary: '#0EA5E9',
      primaryForeground: '#ffffff',
      accent: '#06B6D4',
      bgPrimary: '#082f49',
      bgSecondary: '#0c4a6e',
      textPrimary: '#f0f9ff',
      textSecondary: '#bae6fd',
      border: '#0369a1',
      cardBg: 'rgba(8, 47, 73, 0.8)',
      cardBorder: 'rgba(14, 165, 233, 0.3)'
    }
  },
  'royal-gold': {
    name: 'royal-gold',
    displayName: 'Royal Gold',
    light: {
      primary: '#F59E0B',
      primaryForeground: '#ffffff',
      accent: '#D97706',
      bgPrimary: '#fffbeb',
      bgSecondary: '#fef3c7',
      textPrimary: '#78350f',
      textSecondary: '#92400e',
      border: '#fde68a',
      cardBg: 'rgba(255, 255, 255, 0.8)',
      cardBorder: 'rgba(245, 158, 11, 0.2)'
    },
    dark: {
      primary: '#F59E0B',
      primaryForeground: '#ffffff',
      accent: '#D97706',
      bgPrimary: '#1a1a1a',
      bgSecondary: '#262626',
      textPrimary: '#fffbeb',
      textSecondary: '#fde68a',
      border: '#404040',
      cardBg: 'rgba(38, 38, 38, 0.8)',
      cardBorder: 'rgba(245, 158, 11, 0.3)'
    }
  },
  'crimson-red': {
    name: 'crimson-red',
    displayName: 'Crimson Red',
    light: {
      primary: '#EF4444',
      primaryForeground: '#ffffff',
      accent: '#DC2626',
      bgPrimary: '#fef2f2',
      bgSecondary: '#fee2e2',
      textPrimary: '#7f1d1d',
      textSecondary: '#991b1b',
      border: '#fecaca',
      cardBg: 'rgba(255, 255, 255, 0.8)',
      cardBorder: 'rgba(239, 68, 68, 0.2)'
    },
    dark: {
      primary: '#EF4444',
      primaryForeground: '#ffffff',
      accent: '#DC2626',
      bgPrimary: '#450a0a',
      bgSecondary: '#7f1d1d',
      textPrimary: '#fef2f2',
      textSecondary: '#fecaca',
      border: '#991b1b',
      cardBg: 'rgba(69, 10, 10, 0.8)',
      cardBorder: 'rgba(239, 68, 68, 0.3)'
    }
  },
  'minimal-white': {
    name: 'minimal-white',
    displayName: 'Minimal White',
    light: {
      primary: '#374151',
      primaryForeground: '#ffffff',
      accent: '#111827',
      bgPrimary: '#ffffff',
      bgSecondary: '#f9fafb',
      textPrimary: '#111827',
      textSecondary: '#4b5563',
      border: '#e5e7eb',
      cardBg: 'rgba(255, 255, 255, 0.9)',
      cardBorder: 'rgba(0, 0, 0, 0.05)'
    },
    dark: {
      primary: '#f9fafb',
      primaryForeground: '#111827',
      accent: '#ffffff',
      bgPrimary: '#111827',
      bgSecondary: '#1f2937',
      textPrimary: '#f9fafb',
      textSecondary: '#d1d5db',
      border: '#374151',
      cardBg: 'rgba(31, 41, 55, 0.9)',
      cardBorder: 'rgba(255, 255, 255, 0.05)'
    }
  },
  'github-dark': {
    name: 'github-dark',
    displayName: 'GitHub',
    light: {
      primary: '#0969da',
      primaryForeground: '#ffffff',
      accent: '#2da44e',
      bgPrimary: '#ffffff',
      bgSecondary: '#f6f8fa',
      textPrimary: '#24292f',
      textSecondary: '#57606a',
      border: '#d0d7de',
      cardBg: 'rgba(255, 255, 255, 0.9)',
      cardBorder: 'rgba(208, 215, 222, 0.5)'
    },
    dark: {
      primary: '#58a6ff',
      primaryForeground: '#ffffff',
      accent: '#3fb950',
      bgPrimary: '#0d1117',
      bgSecondary: '#161b22',
      textPrimary: '#c9d1d9',
      textSecondary: '#8b949e',
      border: '#30363d',
      cardBg: 'rgba(22, 27, 34, 0.9)',
      cardBorder: 'rgba(48, 54, 61, 0.5)'
    }
  },
  'material-design': {
    name: 'material-design',
    displayName: 'Material',
    light: {
      primary: '#1976D2',
      primaryForeground: '#ffffff',
      accent: '#FF5722',
      bgPrimary: '#fafafa',
      bgSecondary: '#f5f5f5',
      textPrimary: '#212121',
      textSecondary: '#757575',
      border: '#e0e0e0',
      cardBg: 'rgba(255, 255, 255, 0.9)',
      cardBorder: 'rgba(0, 0, 0, 0.12)'
    },
    dark: {
      primary: '#90CAF9',
      primaryForeground: '#121212',
      accent: '#FFAB91',
      bgPrimary: '#121212',
      bgSecondary: '#1e1e1e',
      textPrimary: '#ffffff',
      textSecondary: '#b3b3b3',
      border: '#333333',
      cardBg: 'rgba(30, 30, 30, 0.9)',
      cardBorder: 'rgba(255, 255, 255, 0.12)'
    }
  },
  'matrix': {
    name: 'matrix',
    displayName: 'Matrix',
    light: {
      primary: '#008F11',
      primaryForeground: '#ffffff',
      accent: '#00FF41',
      bgPrimary: '#f0fdf4',
      bgSecondary: '#dcfce7',
      textPrimary: '#003b00',
      textSecondary: '#008F11',
      border: '#bbf7d0',
      cardBg: 'rgba(255, 255, 255, 0.8)',
      cardBorder: 'rgba(0, 255, 65, 0.2)'
    },
    dark: {
      primary: '#00FF41',
      primaryForeground: '#000000',
      accent: '#008F11',
      bgPrimary: '#000000',
      bgSecondary: '#0a0a0a',
      textPrimary: '#00FF41',
      textSecondary: '#008F11',
      border: '#003b00',
      cardBg: 'rgba(10, 10, 10, 0.8)',
      cardBorder: 'rgba(0, 255, 65, 0.3)'
    }
  },
  'mocha-brown': {
    name: 'mocha-brown',
    displayName: 'Mocha Brown',
    light: {
      primary: '#8B4513',
      primaryForeground: '#ffffff',
      accent: '#D2691E',
      bgPrimary: '#fdf8f5',
      bgSecondary: '#f5e6d3',
      textPrimary: '#3e2723',
      textSecondary: '#5d4037',
      border: '#d7ccc8',
      cardBg: 'rgba(255, 255, 255, 0.8)',
      cardBorder: 'rgba(139, 69, 19, 0.2)'
    },
    dark: {
      primary: '#D2B48C',
      primaryForeground: '#3e2723',
      accent: '#CD853F',
      bgPrimary: '#271408',
      bgSecondary: '#3e2723',
      textPrimary: '#efebe9',
      textSecondary: '#bcaaa4',
      border: '#5d4037',
      cardBg: 'rgba(62, 39, 35, 0.8)',
      cardBorder: 'rgba(210, 180, 140, 0.3)'
    }
  }
};
