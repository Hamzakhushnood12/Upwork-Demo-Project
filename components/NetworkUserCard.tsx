import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { BlurPill } from '@/components/BlurPill';
import { EmojiTagRow } from '@/components/EmojiTagRow';
import { VerifiedBadge } from '@/components/VerifiedBadge';
import { BorderRadius, Colors, FontFamily, Spacing, Typography } from '@/constants/theme';
import { NetworkUser } from '@/data/mockData';

interface NetworkUserCardProps {
  user: NetworkUser;
  width: number;
}

export function NetworkUserCard({ user, width }: NetworkUserCardProps) {
  return (
    <View style={[styles.card, { width }]}>
      <View style={styles.header}>
        <Avatar uri={user.avatar} size={40} />
        <View style={styles.headerInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{user.name}</Text>
            {user.verified ? <VerifiedBadge /> : null}
          </View>
          <Text style={styles.subtitle}>{user.subtitle}</Text>
        </View>
        <View style={styles.connectionsBadge}>
          <Text style={styles.mIcon}>M</Text>
          <Text style={styles.connectionsText}>{user.connections} Connections</Text>
        </View>
      </View>

      <View style={styles.imageWrap}>
        <Image source={{ uri: user.heroImage }} style={styles.heroImage} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.imageGradient}
        />
        <View style={styles.dots}>
          {[0, 1, 2].map((i) => (
            <View key={i} style={[styles.dot, i === 0 && styles.dotActive]} />
          ))}
        </View>
        <View style={styles.locationRow}>
          {user.online ? <View style={styles.onlineDot} /> : null}
          <Ionicons name="location" size={12} color={Colors.textPrimary} />
          <Text style={styles.location}>{user.location}</Text>
        </View>
        <View style={styles.actionRow}>
          <BlurPill style={styles.actionBtn} intensity={80}>
            <View style={styles.actionInner}>
              <Ionicons name="person-add-outline" size={16} color={Colors.textPrimary} />
              <Text style={styles.actionText}>Connect</Text>
            </View>
          </BlurPill>
          <BlurPill style={styles.actionBtn} intensity={80}>
            <View style={styles.actionInner}>
              <Ionicons name="paper-plane-outline" size={16} color={Colors.textPrimary} />
              <Text style={styles.actionText}>DM</Text>
            </View>
          </BlurPill>
        </View>
      </View>

      <BlurPill style={styles.infoPanel} intensity={80}>
        <View style={styles.tagsRow}>
          <EmojiTagRow label="Interests" emojis={user.interests} />
          <EmojiTagRow label="Pro Skills" emojis={user.proSkills} extra={user.proSkillsExtra} />
          <View style={styles.roleChip}>
            <Text style={styles.roleText}>{user.role}</Text>
          </View>
        </View>
      </BlurPill>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.large,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  headerInfo: {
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
  subtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  connectionsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 4,
  },
  mIcon: {
    fontSize: 12,
    fontFamily: FontFamily.bold,
    color: Colors.accent,
  },
  connectionsText: {
    ...Typography.micro,
    color: Colors.textSecondary,
  },
  imageWrap: {
    height: 200,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  imageGradient: {
    ...StyleSheet.absoluteFill,
  },
  dots: {
    position: 'absolute',
    bottom: 80,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.textTertiary,
  },
  dotActive: {
    backgroundColor: Colors.textPrimary,
  },
  locationRow: {
    position: 'absolute',
    bottom: 56,
    left: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.green,
  },
  location: {
    ...Typography.micro,
    color: Colors.textPrimary,
  },
  actionRow: {
    position: 'absolute',
    bottom: Spacing.sm,
    left: Spacing.md,
    right: Spacing.md,
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  actionBtn: {
    flex: 1,
    borderRadius: BorderRadius.pill,
  },
  actionInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  actionText: {
    ...Typography.caption,
    color: Colors.textPrimary,
  },
  infoPanel: {
    margin: Spacing.md,
    borderRadius: BorderRadius.medium,
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.sm,
    padding: Spacing.sm,
  },
  roleChip: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignSelf: 'flex-end',
  },
  roleText: {
    ...Typography.micro,
    color: Colors.textSecondary,
  },
});
