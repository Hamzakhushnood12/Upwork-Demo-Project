import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { VerifiedBadge } from '@/components/VerifiedBadge';
import { BorderRadius, Colors, Spacing, Typography } from '@/constants/theme';

interface InlineProfileCardProps {
  name: string;
  verified: boolean;
  role: string;
  location: string;
  avatar: string;
  interests: string[];
  onClose?: () => void;
}

export function InlineProfileCard({
  name,
  verified,
  role,
  location,
  avatar,
  interests,
  onClose,
}: InlineProfileCardProps) {
  return (
    <BlurView intensity={80} tint="dark" style={styles.card}>
      <View style={styles.header}>
        <Avatar uri={avatar} size={48} online />
        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{name}</Text>
            {verified ? <VerifiedBadge /> : null}
          </View>
          <View style={styles.adminBadge}>
            <Text style={styles.adminText}>{role}</Text>
          </View>
        </View>
        <Pressable onPress={onClose} style={({ pressed }) => [styles.profileBtn, { opacity: pressed ? 0.7 : 1 }]}>
          <Text style={styles.profileText}>Profile</Text>
          <Ionicons name="arrow-up-outline" size={14} color={Colors.textPrimary} />
        </Pressable>
      </View>
      <View style={styles.footer}>
        <Ionicons name="location" size={12} color={Colors.textSecondary} />
        <Text style={styles.location}>{location}</Text>
        <View style={styles.interests}>
          {interests.map((emoji) => (
            <Text key={emoji} style={styles.emoji}>{emoji}</Text>
          ))}
        </View>
      </View>
    </BlurView>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    overflow: 'hidden',
    backgroundColor: Platform.OS === 'android' ? Colors.cardElevated : 'transparent',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  info: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    ...Typography.headingMedium,
    color: Colors.textPrimary,
  },
  adminBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.small,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 4,
  },
  adminText: {
    ...Typography.micro,
    color: Colors.textSecondary,
  },
  profileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  profileText: {
    ...Typography.caption,
    color: Colors.textPrimary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  location: {
    ...Typography.micro,
    color: Colors.textSecondary,
    flex: 1,
  },
  interests: {
    flexDirection: 'row',
    gap: 4,
  },
  emoji: {
    fontSize: 16,
  },
});
