import { Image, StyleSheet, View, ViewStyle } from 'react-native';

import { BorderRadius, Colors, Typography } from '@/constants/theme';

interface AvatarProps {
  uri: string;
  size?: number;
  online?: boolean;
  rounded?: 'circle' | 'square';
  style?: ViewStyle;
}

export function Avatar({ uri, size = 48, online, rounded = 'circle', style }: AvatarProps) {
  const radius = rounded === 'circle' ? size / 2 : BorderRadius.medium;

  return (
    <View style={[styles.wrapper, { width: size, height: size }, style]}>
      <Image source={{ uri }} style={{ width: size, height: size, borderRadius: radius }} />
      {online ? (
        <View
          style={[
            styles.onlineDot,
            {
              width: size * 0.22,
              height: size * 0.22,
              borderRadius: size * 0.11,
              right: size * 0.02,
              bottom: size * 0.02,
            },
          ]}
        />
      ) : null}
    </View>
  );
}

interface AvatarStackProps {
  uris: string[];
  size?: number;
}

export function AvatarStack({ uris, size = 32 }: AvatarStackProps) {
  return (
    <View style={styles.stack}>
      {uris.slice(0, 2).map((uri, index) => (
        <Image
          key={uri}
          source={{ uri }}
          style={[
            styles.stackImage,
            {
              width: size,
              height: size,
              borderRadius: 8,
              marginLeft: index === 0 ? 0 : -size * 0.35,
              zIndex: uris.length - index,
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
  },
  onlineDot: {
    position: 'absolute',
    backgroundColor: Colors.green,
    borderWidth: 2,
    borderColor: Colors.background,
  },
  stack: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stackImage: {
    borderWidth: 2,
    borderColor: Colors.background,
  },
});
