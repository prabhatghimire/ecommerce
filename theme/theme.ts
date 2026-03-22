export const lightTheme = {
  colors: {
    primary: '#3D5CFF',
    secondary: '#828EED',
    background: '#FFFFFF',
    surface: '#F8F9FE',
    text: '#1B1B1B',
    subtext: '#8E8E8E',
    white: '#FFFFFF',
    black: '#000000',
    border: '#E0E0E0',
    error: '#FF4D4F',
    success: '#52C41A',
    warning: '#FAAD14',
    rating: '#FFC107',
    sale: '#FF6B6B',
    cardBackground: '#FFFFFF',
    tabInactive: '#A4A4A4',
    tabActive: '#3D5CFF',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  typography: {
    size: {
      xs: 10,
      sm: 12,
      md: 14,
      lg: 16,
      xl: 20,
      xxl: 24,
    },
    weight: {
      light: '300',
      regular: '400',
      medium: '500',
      bold: '700',
    },
  },
} as const;

export const darkTheme = {
  ...lightTheme,
  colors: {
    ...lightTheme.colors,
    background: '#121212',
    surface: '#1E1E1E',
    text: '#FFFFFF',
    subtext: '#AAAAAA',
    cardBackground: '#1E1E1E',
    border: '#333333',
  },
} as const;

export type AppTheme = typeof lightTheme;
