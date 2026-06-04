export const Colors = {
  navy:        '#0d1b5c',
  navyLight:   '#1a3a8a',
  brand:       '#1a6fd4',
  brandLight:  '#4a9eff',

  // Light theme
  bgLight:      '#f8fafc',
  bgLight2:     '#ffffff',
  cardLight:    '#ffffff',
  borderLight:  '#e2e8f0',
  textLight:    '#0f172a',
  subtextLight: '#64748b',
  placeholderLight: '#94a3b8',

  // Dark theme
  bgDark:      '#0f172a',
  bgDark2:     '#1e293b',
  cardDark:    '#1e293b',
  borderDark:  '#334155',
  textDark:    '#f1f5f9',
  subtextDark: '#94a3b8',
  placeholderDark: '#64748b',
} as const

export type ThemeColors = {
  bg:          string
  bg2:         string
  card:        string
  border:      string
  text:        string
  subtext:     string
  placeholder: string
  isDark:      boolean
}

export function getTheme(dark: boolean): ThemeColors {
  return dark
    ? {
        bg:          Colors.bgDark,
        bg2:         Colors.bgDark2,
        card:        Colors.cardDark,
        border:      Colors.borderDark,
        text:        Colors.textDark,
        subtext:     Colors.subtextDark,
        placeholder: Colors.placeholderDark,
        isDark:      true,
      }
    : {
        bg:          Colors.bgLight,
        bg2:         Colors.bgLight2,
        card:        Colors.cardLight,
        border:      Colors.borderLight,
        text:        Colors.textLight,
        subtext:     Colors.subtextLight,
        placeholder: Colors.placeholderLight,
        isDark:      false,
      }
}
