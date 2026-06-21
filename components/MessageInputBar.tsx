import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { BorderRadius, Colors, InputGradient, Spacing, Typography } from '@/constants/theme';

interface MessageInputBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  placeholder?: string;
  variant?: 'default' | 'gradient';
  showEmoji?: boolean;
  showSettings?: boolean;
}

export function MessageInputBar({
  value,
  onChangeText,
  onSend,
  placeholder = 'Write a message...',
  variant = 'default',
  showEmoji = false,
  showSettings = false,
}: MessageInputBarProps) {
  const inputContent = (
    <View style={styles.inputRow}>
      {showEmoji ? (
        <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <Ionicons name="happy-outline" size={20} color={Colors.textSecondary} />
        </Pressable>
      ) : (
        <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <Ionicons name="add" size={24} color={Colors.textPrimary} />
        </Pressable>
      )}
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.textTertiary}
        multiline
      />
      {showSettings ? (
        <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <Ionicons name="settings-outline" size={20} color={Colors.textSecondary} />
        </Pressable>
      ) : (
        <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <Ionicons name="mic-outline" size={20} color={Colors.textSecondary} />
        </Pressable>
      )}
      <Pressable
        onPress={onSend}
        style={({ pressed }) => [styles.sendBtn, { opacity: pressed ? 0.7 : 1 }]}>
        <Ionicons name="arrow-up" size={20} color={Colors.textPrimary} />
      </Pressable>
    </View>
  );

  if (variant === 'gradient') {
    return (
      <LinearGradient colors={InputGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.gradientWrap}>
        {inputContent}
      </LinearGradient>
    );
  }

  return <View style={styles.defaultWrap}>{inputContent}</View>;
}

const styles = StyleSheet.create({
  defaultWrap: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    marginHorizontal: Spacing.lg,
    padding: Spacing.sm,
  },
  gradientWrap: {
    borderRadius: BorderRadius.pill,
    marginHorizontal: Spacing.lg,
    padding: 2,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.pill,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    ...Typography.body,
    color: Colors.textPrimary,
    maxHeight: 100,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.cardElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
