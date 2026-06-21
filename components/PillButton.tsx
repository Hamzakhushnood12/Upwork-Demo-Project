import { Ionicons } from '@expo/vector-icons';
import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { BorderRadius, Colors, FontFamily, Typography } from '@/constants/theme';

interface PillButtonProps {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
  variant?: 'dark' | 'white' | 'subtle';
  style?: ViewStyle;
  flex?: number;
  children?: ReactNode;
}

export function PillButton({
  label,
  icon,
  onPress,
  variant = 'dark',
  style,
  flex,
  children,
}: PillButtonProps) {
  const isWhite = variant === 'white';
  const isSubtle = variant === 'subtle';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isWhite && styles.white,
        isSubtle && styles.subtle,
        flex !== undefined && { flex },
        { opacity: pressed ? 0.7 : 1 },
        style,
      ]}>
      {icon ? (
        <Ionicons
          name={icon}
          size={16}
          color={isWhite ? Colors.background : Colors.textPrimary}
          style={styles.icon}
        />
      ) : null}
      {children}
      <Text
        style={[
          styles.label,
          isWhite && styles.whiteLabel,
          isSubtle && styles.subtleLabel,
        ]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  white: {
    backgroundColor: Colors.textPrimary,
    borderColor: Colors.textPrimary,
  },
  subtle: {
    backgroundColor: Colors.cardElevated,
    borderColor: Colors.border,
  },
  icon: {
    marginRight: 2,
  },
  label: {
    ...Typography.caption,
    fontFamily: FontFamily.medium,
    color: Colors.textPrimary,
  },
  whiteLabel: {
    color: Colors.background,
  },
  subtleLabel: {
    color: Colors.textSecondary,
  },
});
