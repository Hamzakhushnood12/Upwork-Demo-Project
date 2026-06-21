import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { BorderRadius, Colors, Typography } from '@/constants/theme';
import { truncate } from '@/utils/text';

import { BlurPill } from './BlurPill';

interface LocationPillProps {
  location: string;
  maxLength?: number;
  showFilter?: boolean;
  style?: ViewStyle;
  blurred?: boolean;
}

export function LocationPill({
  location,
  maxLength = 30,
  showFilter = false,
  style,
  blurred = false,
}: LocationPillProps) {
  const content = (
    <View style={styles.row}>
      <Ionicons name="location" size={14} color={Colors.textPrimary} />
      <Text style={styles.text}>{truncate(location, maxLength)}</Text>
      {showFilter ? (
        <Ionicons name="options-outline" size={14} color={Colors.textSecondary} />
      ) : null}
    </View>
  );

  if (blurred) {
    return (
      <BlurPill style={style}>
        {content}
      </BlurPill>
    );
  }

  return <View style={[styles.pill, style]}>{content}</View>;
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    alignSelf: 'flex-start',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  text: {
    ...Typography.caption,
    color: Colors.textPrimary,
  },
});
