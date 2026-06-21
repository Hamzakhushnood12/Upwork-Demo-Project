import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { BorderRadius, Colors, Spacing, Typography } from '@/constants/theme';
import { SearchResult } from '@/data/mockData';

interface SearchResultCardProps {
  result: SearchResult;
  onPress?: () => void;
}

export function SearchResultCard({ result, onPress }: SearchResultCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, { opacity: pressed ? 0.7 : 1 }]}>
      <Avatar uri={result.avatar} size={48} rounded="square" />
      <View style={styles.content}>
        <Text style={styles.name}>{result.name}</Text>
        <Text style={styles.subtitle}>{result.subtitle}</Text>
        <Text style={styles.location}>{result.location}</Text>
      </View>
      <View style={styles.typeBadge}>
        <Text style={styles.typeText}>{result.type}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  content: {
    flex: 1,
  },
  name: {
    ...Typography.headingMedium,
    color: Colors.textPrimary,
  },
  subtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  location: {
    ...Typography.micro,
    color: Colors.textTertiary,
    marginTop: 2,
  },
  typeBadge: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.small,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  typeText: {
    ...Typography.micro,
    color: Colors.textSecondary,
    textTransform: 'capitalize',
  },
});
