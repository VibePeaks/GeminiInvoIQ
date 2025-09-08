// Centralized styling utilities and theme

import { StyleSheet, Dimensions, Platform } from 'react-native';
import { COLORS } from './constants';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Shadow styles for different elevations
export const shadows = StyleSheet.create({
  small: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 8,
  },
});

// Common layout styles
export const layouts = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.GRAY[100],
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowAround: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  column: {
    flexDirection: 'column',
  },
  spaceBetween: {
    justifyContent: 'space-between',
  },
  spaceAround: {
    justifyContent: 'space-around',
  },
  flex1: {
    flex: 1,
  },
  flexWrap: {
    flexWrap: 'wrap',
  },
});

// Common spacing
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Common border radius
export const borderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 50,
};

// Typography styles
export const typography = StyleSheet.create({
  // Headings
  h1: {
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 40,
    color: COLORS.DARK,
  },
  h2: {
    fontSize: 28,
    fontWeight: '600',
    lineHeight: 36,
    color: COLORS.DARK,
  },
  h3: {
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 32,
    color: COLORS.DARK,
  },
  h4: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
    color: COLORS.DARK,
  },
  h5: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
    color: COLORS.DARK,
  },
  h6: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
    color: COLORS.DARK,
  },

  // Body text
  bodyLarge: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    color: COLORS.DARK,
  },
  body: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    color: COLORS.DARK,
  },
  bodySmall: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    color: COLORS.GRAY[600],
  },

  // Special text
  caption: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    color: COLORS.GRAY[500],
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    color: COLORS.DARK,
  },
  button: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
    color: COLORS.WHITE,
  },
});

// Form styles
export const forms = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: COLORS.GRAY[300],
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    fontSize: 16,
    backgroundColor: COLORS.WHITE,
    color: COLORS.DARK,
    ...Platform.select({
      ios: {
        shadowColor: COLORS.GRAY[400],
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  inputFocused: {
    borderColor: COLORS.PRIMARY,
    ...shadows.small,
  },
  inputError: {
    borderColor: COLORS.DANGER,
  },
  inputDisabled: {
    backgroundColor: COLORS.GRAY[100],
    color: COLORS.GRAY[500],
  },
  label: {
    ...typography.label,
    marginBottom: spacing.xs,
  },
  labelRequired: {
    ...typography.label,
    marginBottom: spacing.xs,
  },
  errorText: {
    ...typography.caption,
    color: COLORS.DANGER,
    marginTop: spacing.xs,
  },
  helperText: {
    ...typography.caption,
    marginTop: spacing.xs,
  },
});

// Button styles
export const buttons = StyleSheet.create({
  base: {
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.small,
  },
  primary: {
    ...typography.button,
    backgroundColor: COLORS.PRIMARY,
  },
  secondary: {
    ...typography.button,
    backgroundColor: COLORS.WHITE,
    borderWidth: 1,
    borderColor: COLORS.PRIMARY,
    color: COLORS.PRIMARY,
  },
  danger: {
    ...typography.button,
    backgroundColor: COLORS.DANGER,
  },
  success: {
    ...typography.button,
    backgroundColor: COLORS.SUCCESS,
  },
  disabled: {
    opacity: 0.5,
  },
  small: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  large: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
});

// Card styles
export const cards = StyleSheet.create({
  base: {
    backgroundColor: COLORS.WHITE,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginVertical: spacing.sm,
    marginHorizontal: spacing.sm,
    ...shadows.medium,
  },
  elevated: {
    ...shadows.large,
  },
  outlined: {
    borderWidth: 1,
    borderColor: COLORS.GRAY[300],
    ...shadows.small,
  },
  header: {
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h6,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodySmall,
    color: COLORS.GRAY[600],
  },
});

// Modal styles
export const modals = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: COLORS.WHITE,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    margin: spacing.lg,
    maxHeight: screenHeight * 0.8,
    width: screenWidth * 0.9,
    ...shadows.large,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.GRAY[200],
  },
  title: {
    ...typography.h5,
    flex: 1,
  },
  closeButton: {
    padding: spacing.xs,
  },
  closeText: {
    fontSize: 24,
    color: COLORS.GRAY[500],
    fontWeight: '300',
  },
  content: {
    flex: 1,
  },
});

// List styles
export const lists = StyleSheet.create({
  container: {
    backgroundColor: COLORS.WHITE,
    borderRadius: borderRadius.md,
    marginVertical: spacing.xs,
    ...shadows.small,
  },
  item: {
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.GRAY[200],
  },
  itemLast: {
    borderBottomWidth: 0,
  },
  itemTitle: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  itemSubtitle: {
    ...typography.bodySmall,
    color: COLORS.GRAY[600],
  },
  itemAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

// Status indicator styles
export const statusIndicators = StyleSheet.create({
  container: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  // Status variants
  draft: {
    backgroundColor: COLORS.GRAY[200],
  },
  draftText: {
    color: COLORS.GRAY[700],
  },
  active: {
    backgroundColor: COLORS.INFO,
  },
  activeText: {
    color: COLORS.WHITE,
  },
  completed: {
    backgroundColor: COLORS.SUCCESS,
  },
  completedText: {
    color: COLORS.WHITE,
  },
  overdue: {
    backgroundColor: COLORS.DANGER,
  },
  overdueText: {
    color: COLORS.WHITE,
  },
  paid: {
    backgroundColor: COLORS.SUCCESS,
  },
  paidText: {
    color: COLORS.WHITE,
  },
  sent: {
    backgroundColor: COLORS.WARNING,
  },
  sentText: {
    color: COLORS.WHITE,
  },
});

// Utility functions for dynamic styling
export const createDynamicStyles = (theme: 'light' | 'dark' = 'light') => {
  const isDark = theme === 'dark';

  return StyleSheet.create({
    container: {
      backgroundColor: isDark ? COLORS.DARK : COLORS.GRAY[100],
    },
    text: {
      color: isDark ? COLORS.WHITE : COLORS.DARK,
    },
    card: {
      backgroundColor: isDark ? COLORS.GRAY[800] : COLORS.WHITE,
    },
  });
};

// Screen dimensions
export const screen = {
  width: screenWidth,
  height: screenHeight,
  isSmall: screenWidth < 380,
  isTablet: screenWidth >= 768,
};

// Platform-specific styles
export const platform = StyleSheet.create({
  iosSafeArea: {
    ...Platform.select({
      ios: {
        paddingTop: 44, // Safe area for iOS
      },
      android: {
        paddingTop: 0,
      },
    }),
  },
  androidSafeArea: {
    ...Platform.select({
      android: {
        paddingTop: 24, // Status bar height for Android
      },
      ios: {
        paddingTop: 0,
      },
    }),
  },
});
