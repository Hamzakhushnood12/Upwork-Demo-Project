import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BorderRadius, Colors, FontFamily, Spacing, Typography } from '@/constants/theme';

interface InterestChip {
  id: string;
  label: string;
  emoji?: string;
}

interface InterestChipRowProps {
  chips: InterestChip[];
  activeId?: string;
  onSelect?: (id: string) => void;
  showSearch?: boolean;
}

export function InterestChipRow({
  chips,
  activeId,
  onSelect,
  showSearch = true,
}: InterestChipRowProps) {
  return (
    <View>
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      {chips.map((chip) => {
        const isActive = chip.id === activeId;
        return (
          <Pressable
            key={chip.id}
            onPress={() => onSelect?.(chip.id)}
            style={({ pressed }) => [
              styles.chip,
              isActive && styles.chipActive,
              { opacity: pressed ? 0.7 : 1 },
            ]}>
            {chip.emoji ? <Text style={styles.emoji}>{chip.emoji}</Text> : null}
            <Text style={[styles.label, isActive && styles.labelActive]}>{chip.label}</Text>
          </Pressable>
        );
      })}
      {showSearch ? (
        <Pressable style={({ pressed }) => [styles.searchChip, { opacity: pressed ? 0.7 : 1 }]}>
          <Ionicons name="search" size={16} color={Colors.textSecondary} />
        </Pressable>
      ) : null}
    </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
    height: 32,
  },
  chipActive: {
    backgroundColor: Colors.textPrimary,
    borderColor: Colors.textPrimary,
  },
  emoji: {
    fontSize: 14,
  },
  label: {
    ...Typography.caption,
    fontFamily: FontFamily.medium,
    color: Colors.textSecondary,
  },
  labelActive: {
    color: Colors.background,
  },
  searchChip: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
