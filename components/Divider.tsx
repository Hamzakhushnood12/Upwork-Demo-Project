import { StyleSheet, View, ViewStyle } from 'react-native';

import { Colors } from '@/constants/theme';

interface DividerProps {
  vertical?: boolean;
  style?: ViewStyle;
}

export function Divider({ vertical = false, style }: DividerProps) {
  return (
    <View
      style={[
        vertical ? styles.vertical : styles.horizontal,
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  vertical: {
    width: 1,
    backgroundColor: Colors.border,
    alignSelf: 'stretch',
  },
  horizontal: {
    height: 1,
    backgroundColor: Colors.border,
    alignSelf: 'stretch',
  },
});
