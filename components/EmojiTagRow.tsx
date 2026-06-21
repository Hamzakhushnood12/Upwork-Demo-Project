import { StyleSheet, Text, View } from 'react-native';

import { BorderRadius, Colors, Spacing, Typography } from '@/constants/theme';

interface EmojiTagRowProps {
  label: string;
  emojis: string[];
  extra?: number;
}

export function EmojiTagRow({ label, emojis, extra }: EmojiTagRowProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.emojis}>
        {emojis.map((emoji) => (
          <View key={emoji} style={styles.emojiBox}>
            <Text style={styles.emoji}>{emoji}</Text>
          </View>
        ))}
        {extra ? (
          <View style={styles.extraBox}>
            <Text style={styles.extra}>+{extra}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  label: {
    ...Typography.micro,
    color: Colors.textTertiary,
    marginBottom: Spacing.xs,
  },
  emojis: {
    flexDirection: 'row',
    gap: 4,
  },
  emojiBox: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.small,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 14,
  },
  extraBox: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.small,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  extra: {
    ...Typography.micro,
    color: Colors.textSecondary,
  },
});
