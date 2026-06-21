import { StyleSheet, Text, View } from 'react-native';

import { BorderRadius, Colors, Spacing, Typography } from '@/constants/theme';

interface ReactionPillsProps {
  reactions: { emoji: string; count: number }[];
}

export function ReactionPills({ reactions }: ReactionPillsProps) {
  return (
    <View style={styles.row}>
      {reactions.map((reaction) => (
        <View key={reaction.emoji} style={styles.pill}>
          <Text style={styles.emoji}>{reaction.emoji}</Text>
          <Text style={styles.count}>{reaction.count}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.xs,
    marginTop: Spacing.xs,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  emoji: {
    fontSize: 12,
  },
  count: {
    ...Typography.micro,
    color: Colors.textSecondary,
  },
});
