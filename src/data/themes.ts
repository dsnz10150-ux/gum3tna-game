import type { ThemeConfig, ThemeId } from '../types/game';

export const THEMES: ThemeConfig[] = [
  {
    id: 'obsidian-gold',
    name: 'الذهبي الملكي',
    subtitle: 'فخامة ليلية بلمسة ذهب',
    isLight: false,
    swatches: ['#0c0f15', '#1c2331', '#d4af37'],
  },
  {
    id: 'emerald-majlis',
    name: 'الزمردي الفاخر',
    subtitle: 'أصالة المجلس الأخضر',
    isLight: false,
    swatches: ['#061b15', '#11352a', '#e0b85a'],
  },
  {
    id: 'sapphire-velvet',
    name: 'الياقوت الليلي',
    subtitle: 'كحلي مخملي بعنبر دافئ',
    isLight: false,
    swatches: ['#071122', '#152847', '#f0b44c'],
  },
  {
    id: 'burgundy-heritage',
    name: 'العنابي التراثي',
    subtitle: 'دفء فاخر وذهبي وردي',
    isLight: false,
    swatches: ['#1c080f', '#361421', '#e5b97f'],
  },
  {
    id: 'ivory-daylight',
    name: 'العاجي العصري',
    subtitle: 'مثالي للغرف المضيئة',
    isLight: true,
    swatches: ['#f5f1e8', '#ede6d6', '#9a7221'],
  },
];

export const DEFAULT_THEME_ID: ThemeId = 'obsidian-gold';

export const TEAM_COLORS = [
  '#2f9d7e', // Emerald Teal
  '#d95f4a', // Terracotta Coral
  '#3f82c4', // Royal Azure
  '#c9922c', // Warm Amber
];

export const DEFAULT_TEAM_NAMES = [
  'فريق الصقور',
  'فريق النخبة',
  'فريق الفرسان',
  'فريق القمة',
];
