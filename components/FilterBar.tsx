import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BorderRadius, Colors, FontFamily, Spacing, Typography } from '@/constants/theme';
import { truncate } from '@/utils/text';

import { GradientGlowButton } from './GradientGlowButton';

interface FilterBarProps {
  location: string;
  viewOptions: string[];
  activeView: string;
  onViewChange: (view: string) => void;
  onFilterPress?: () => void;
}

export function FilterBar({
  location,
  viewOptions,
  activeView,
  onViewChange,
  onFilterPress,
}: FilterBarProps) {
  return (
    <View style={styles.container}>
      <Pressable style={({ pressed }) => [styles.locationPill, { opacity: pressed ? 0.7 : 1 }]}>
        <Ionicons name="location" size={14} color={Colors.textPrimary} />
        <Text style={styles.locationText}>{truncate(location, 22)}</Text>
      </Pressable>
      <GradientGlowButton icon="options-outline" onPress={onFilterPress} />
      <Pressable style={({ pressed }) => [styles.iconBtn, { opacity: pressed ? 0.7 : 1 }]}>
        <Ionicons name="swap-vertical" size={18} color={Colors.textPrimary} />
      </Pressable>
      <View style={styles.toggleGroup}>
        {viewOptions.map((option) => {
          const isActive = option === activeView;
          return (
            <Pressable
              key={option}
              onPress={() => onViewChange(option)}
              style={({ pressed }) => [
                styles.toggleItem,
                isActive && styles.toggleActive,
                { opacity: pressed ? 0.7 : 1 },
              ]}>
              <Text style={[styles.toggleText, isActive && styles.toggleTextActive]}>{option}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

interface TogglePillRowProps {
  options: { id: string; label: string; badge?: number; icon?: keyof typeof Ionicons.glyphMap }[];
  activeId: string;
  onChange: (id: string) => void;
}

export function TogglePillRow({ options, activeId, onChange }: TogglePillRowProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.toggleRow}>
      {options.map((option) => {
        const isActive = option.id === activeId;
        return (
          <Pressable
            key={option.id}
            onPress={() => onChange(option.id)}
            style={({ pressed }) => [
              styles.togglePill,
              isActive && styles.togglePillActive,
              { opacity: pressed ? 0.7 : 1 },
            ]}>
            {option.icon ? (
              <Ionicons
                name={option.icon}
                size={14}
                color={isActive ? Colors.textPrimary : Colors.textSecondary}
              />
            ) : null}
            <Text style={[styles.togglePillText, isActive && styles.togglePillTextActive]}>
              {option.label}
            </Text>
            {option.badge !== undefined ? (
              <View style={styles.toggleBadge}>
                <Text style={styles.toggleBadgeText}>{option.badge}</Text>
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  locationPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  locationText: {
    ...Typography.caption,
    color: Colors.textPrimary,
    flex: 1,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.medium,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleGroup: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 3,
  },
  toggleItem: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BorderRadius.pill,
  },
  toggleActive: {
    backgroundColor: Colors.cardElevated,
  },
  toggleText: {
    ...Typography.caption,
    fontFamily: FontFamily.medium,
    color: Colors.textSecondary,
  },
  toggleTextActive: {
    color: Colors.textPrimary,
  },
  toggleRow: {
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
  },
  togglePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.small,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  togglePillActive: {
    backgroundColor: Colors.cardElevated,
  },
  togglePillText: {
    ...Typography.caption,
    fontFamily: FontFamily.medium,
    color: Colors.textSecondary,
  },
  togglePillTextActive: {
    color: Colors.textPrimary,
  },
  toggleBadge: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.badge,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  toggleBadgeText: {
    fontSize: 10,
    fontFamily: FontFamily.bold,
    color: Colors.background,
  },
});
