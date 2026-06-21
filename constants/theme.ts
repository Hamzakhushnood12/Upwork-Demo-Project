import { TextStyle } from 'react-native';

export const Colors = {
  background: '#0A0A0A',
  surface: '#141414',
  card: '#1C1C1E',
  cardElevated: '#242426',
  border: '#2C2C2E',
  textPrimary: '#FFFFFF',
  textSecondary: '#FFFFFFCC',
  textTertiary: '#FFFFFF99',
  accent: '#F5A623',
  blue: '#0A84FF',
  green: '#DCFE37',
  verified: '#0A84FF',
  // badge: '#30D158',
  badge: '#DCFE37',
  mention: '#D4FF00',
  warning: '#FFD60A',
};

export const InputGradient = ['#0A84FF', '#00D4FF'] as const;
export const BorderGradient = ['#8B5CF6', '#3B82F6', '#10B981'] as const;

export const FontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semiBold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
};

export const Typography = {
  headingLarge: {
    fontSize: 22,
    fontWeight: '700' as TextStyle['fontWeight'],
    fontFamily: FontFamily.bold,
  },
  headingMedium: {
    fontSize: 17,
    fontWeight: '600' as TextStyle['fontWeight'],
    fontFamily: FontFamily.semiBold,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as TextStyle['fontWeight'],
    fontFamily: FontFamily.regular,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as TextStyle['fontWeight'],
    fontFamily: FontFamily.regular,
  },
  micro: {
    fontSize: 11,
    fontWeight: '500' as TextStyle['fontWeight'],
    fontFamily: FontFamily.medium,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const BorderRadius = {
  small: 8,
  medium: 12,
  large: 16,
  xl: 20,
  pill: 100,
};

export const TabBarHeight = 72;
