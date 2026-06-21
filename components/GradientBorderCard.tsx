import { Canvas, LinearGradient, RoundedRect, vec } from '@shopify/react-native-skia';
import { ReactNode, useState } from 'react';
import { LayoutChangeEvent, StyleSheet, View, ViewStyle } from 'react-native';

import { BorderGradient, Colors } from '@/constants/theme';

interface GradientBorderCardProps {
  children: ReactNode;
  width: number;
  borderRadius?: number;
  borderWidth?: number;
  style?: ViewStyle;
}

export function GradientBorderCard({
  children,
  width,
  borderRadius = 16,
  borderWidth = 1.5,
  style,
}: GradientBorderCardProps) {
  const [height, setHeight] = useState(400);

  const onLayout = (event: LayoutChangeEvent) => {
    setHeight(event.nativeEvent.layout.height);
  };

  return (
    <View style={[styles.container, { width, borderRadius }, style]} onLayout={onLayout}>
      <Canvas style={StyleSheet.absoluteFill}>
        <RoundedRect x={0} y={0} width={width} height={height} r={borderRadius}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(width, height)}
            colors={[...BorderGradient]}
          />
        </RoundedRect>
        <RoundedRect
          x={borderWidth}
          y={borderWidth}
          width={width - borderWidth * 2}
          height={height - borderWidth * 2}
          r={borderRadius - borderWidth}
          color={Colors.card}
        />
      </Canvas>
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  content: {
    flex: 1,
  },
});
