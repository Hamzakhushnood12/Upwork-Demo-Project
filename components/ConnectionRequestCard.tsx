import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { EmojiTagRow } from '@/components/EmojiTagRow';
import { LocationPill } from '@/components/LocationPill';
import { PillButton } from '@/components/PillButton';
import { VerifiedBadge } from '@/components/VerifiedBadge';
import { BorderRadius, Colors, Spacing, Typography } from '@/constants/theme';
import { ConnectionRequest } from '@/data/mockData';

interface ConnectionRequestCardProps {
  request: ConnectionRequest;
}

export function ConnectionRequestCard({ request }: ConnectionRequestCardProps) {
  const router = useRouter();

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Image source={{ uri: request.heroImage }} style={styles.heroImage} />
        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{request.name}</Text>
            {request.verified ? <VerifiedBadge /> : null}
            <Pressable style={styles.menuBtn}>
              <Ionicons name="ellipsis-vertical" size={18} color={Colors.textSecondary} />
            </Pressable>
          </View>
          <Text style={styles.title}>{request.title}</Text>
          <View style={styles.actionRow}>
            <PillButton label="DM" icon="paper-plane-outline" style={styles.actionBtn} />
            <PillButton
              label="Chat with DP"
              icon="sparkles"
              style={styles.actionBtn}
              onPress={() => router.push('/chat/digital-persona')}
            />
          </View>
          <PillButton label="Visit Profile" variant="subtle" style={styles.visitBtn} />
        </View>
      </View>
      <View style={styles.meta}>
        <LocationPill location={request.location} maxLength={28} />
        <EmojiTagRow label="Interests" emojis={request.interests.slice(0, 3)} extra={request.proSkillsExtra} />
        {request.thingsInCommon ? (
          <View style={styles.commonBadge}>
            <View style={styles.yellowDot} />
            <Text style={styles.commonText}>Things in Common {request.thingsInCommon}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.large,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
  },
  top: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  heroImage: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.medium,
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
    flex: 1,
  },
  menuBtn: {
    padding: 4,
  },
  title: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
    marginBottom: Spacing.sm,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  actionBtn: {
    flex: 1,
  },
  visitBtn: {
    width: '100%',
  },
  meta: {
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: Spacing.sm,
  },
  commonBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  yellowDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.warning,
  },
  commonText: {
    ...Typography.micro,
    color: Colors.textSecondary,
  },
});
