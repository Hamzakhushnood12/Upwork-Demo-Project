import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { BorderRadius, Colors, Typography } from '@/constants/theme';
import { truncate } from '@/utils/text';

import { BlurPill } from './BlurPill';

interface LocationPillProps {
  location: string;
  maxLength?: number;
  showFilter?: boolean;
  onFilterPress?: () => void;
  style?: ViewStyle;
  blurred?: boolean;
}

export function LocationPill({
  location,
  maxLength = 0,
  showFilter = false,
  onFilterPress,
  style,
  blurred = false,
}: LocationPillProps) {
  const content = (
    <View style={styles.row}>
      <View style={styles.statusDot} />
      <Ionicons name="navigate" size={14} color={Colors.textPrimary} style={styles.navIcon} />
      <Text style={styles.text} numberOfLines={1}>
        {truncate(location, maxLength)}
      </Text>
    </View>
  );

  if (blurred) {
    return (
      <View style={[styles.container, style]}>
        <BlurPill style={styles.locationPill} contentStyle={styles.locationContent} intensity={80}>
          {content}
        </BlurPill>
        {showFilter ? (
          <Pressable
            onPress={onFilterPress}
            style={({ pressed }) => [styles.filterPressable, { opacity: pressed ? 0.7 : 1 }]}>
            <BlurPill
              style={styles.filterButton}
              contentStyle={styles.filterContent}
              intensity={80}>
              <Ionicons name="options" size={18} color={Colors.textPrimary} />
            </BlurPill>
          </Pressable>
        ) : null}
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <View style={[styles.pill, styles.locationPill]}>{content}</View>
      {showFilter ? (
        <Pressable
          onPress={onFilterPress}
          style={({ pressed }) => [styles.filterPressable, { opacity: pressed ? 0.7 : 1 }]}>
          <View style={styles.filterButtonSolid}>
            <Ionicons name="options" size={18} color={Colors.textPrimary} />
          </View>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: '90%',
    alignSelf: 'center',
  },
  locationPill: {
    flex: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  locationContent: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.green,
    shadowColor: Colors.green,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 6,
    elevation: 4,
  },
  navIcon: {
    transform: [{ rotate: '45deg' }],
  },
  text: {
    ...Typography.caption,
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  filterPressable: {
    flexShrink: 0,
  },
  filterButton: {
    borderRadius: BorderRadius.medium,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  filterContent: {
    width: 40,
    height: 40,
    paddingHorizontal: 0,
    paddingVertical: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterButtonSolid: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.small,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
