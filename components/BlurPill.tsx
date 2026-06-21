import { BlurView } from 'expo-blur';
import { ReactNode } from 'react';
import { Platform, StyleSheet, View, ViewStyle } from 'react-native';

import { BorderRadius, Colors } from '@/constants/theme';

interface BlurPillProps {
  children: ReactNode;
  style?: ViewStyle;
  contentStyle?: ViewStyle;
  intensity?: number;
}

export function BlurPill({ children, style, contentStyle, intensity = 80 }: BlurPillProps) {
  return (
    <View style={[styles.wrapper, style]}>
      <BlurView intensity={intensity} tint="dark" style={[styles.blur, contentStyle]}>
        {children}
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: BorderRadius.pill,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  blur: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: Platform.OS === 'android' ? 'rgba(20,20,20,0.85)' : 'transparent',
  },
});
