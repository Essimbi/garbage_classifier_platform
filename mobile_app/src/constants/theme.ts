/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#1A1A1A',
    background: '#FFFFFF',
    backgroundElement: '#E8F3ED',
    backgroundSelected: '#D4E5DC',
    textSecondary: '#666666',
    primary: '#2D9E6F',
    primaryLight: '#4CB899',
    secondary: '#2D9E6F',
    accent: '#2D9E6F',
    success: '#2D9E6F',
    error: '#C85A54',
  },
  dark: {
    text: '#E8F3ED',
    background: '#0F2818',
    backgroundElement: '#1A3D28',
    backgroundSelected: '#244A34',
    textSecondary: '#A8C4B4',
    primary: '#4CB899',
    primaryLight: '#6FD9B4',
    secondary: '#A8C4B4',
    accent: '#4CB899',
    success: '#4CB899',
    error: '#E8765A',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
