import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { Colors } from '@/constants/theme';

export function VerifiedBadge() {
  return (
    <View style={styles.badge}>
      <Ionicons name="checkmark" size={9} color={Colors.textPrimary} />
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.verified,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
});
