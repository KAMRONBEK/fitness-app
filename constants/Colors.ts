// Premium fitness app color palette
export const Colors = {
  // Primary accent — vibrant electric violet
  primary: '#8B5CF6',
  primaryLight: '#A78BFA',
  primaryDark: '#7C3AED',

  // Secondary accent — energetic cyan
  accent: '#06D6A0',
  accentDark: '#05B384',

  // Backgrounds
  bgDark: '#0A0A0F',
  bgCard: '#13131A',
  bgCardHover: '#1A1A25',
  bgElevated: '#1E1E2A',

  // Text
  textPrimary: '#F1F1F6',
  textSecondary: '#9494A8',
  textMuted: '#5E5E72',

  // Status
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
  locked: '#EF4444',
  unlocked: '#22C55E',

  // Misc
  border: '#2A2A3A',
  overlay: 'rgba(0, 0, 0, 0.7)',
  shadow: '#000000',

  // Gradients (start, end)
  gradientPrimary: ['#8B5CF6', '#6D28D9'] as const,
  gradientAccent: ['#06D6A0', '#059669'] as const,
  gradientDark: ['#13131A', '#0A0A0F'] as const,
  gradientCard: ['rgba(139,92,246,0.08)', 'rgba(6,214,160,0.04)'] as const,
};

export default Colors;
