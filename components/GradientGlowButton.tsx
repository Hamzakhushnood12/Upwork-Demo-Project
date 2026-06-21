import { Ionicons } from '@expo/vector-icons';
import { Canvas, Circle, LinearGradient, vec } from '@shopify/react-native-skia';
import { Pressable, StyleSheet, View } from 'react-native';

import { BorderRadius, Colors } from '@/constants/theme';

interface GradientGlowButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
  size?: number;
}

export function GradientGlowButton({ icon, onPress, size = 40 }: GradientGlowButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.wrapper, { opacity: pressed ? 0.7 : 1 }]}>
      <View style={[styles.glow, { width: size + 8, height: size + 8 }]}>
        <Canvas style={StyleSheet.absoluteFill}>
          <Circle cx={(size + 8) / 2} cy={(size + 8) / 2} r={size / 2 + 2}>
            <LinearGradient
              start={vec(0, 0)}
              end={vec(size + 8, size + 8)}
              colors={['#8B5CF6', '#3B82F6', '#10B981']}
            />
          </Circle>
        </Canvas>
      </View>
      <View style={[styles.button, { width: size, height: size, borderRadius: size / 2 }]}>
        <Ionicons name={icon} size={20} color={Colors.textPrimary} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.medium,
  },
});
