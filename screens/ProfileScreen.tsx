import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { BadgeIcon } from '@/components/BadgeIcon';
import { BlurPill } from '@/components/BlurPill';
import { IconButton } from '@/components/IconButton';
import { LocationPill } from '@/components/LocationPill';
import { PillButton } from '@/components/PillButton';
import { SectionHeader } from '@/components/SectionHeader';
import { StatsOverlayRow } from '@/components/StatsOverlayRow';
import { VerifiedBadge } from '@/components/VerifiedBadge';
import { BorderRadius, Colors, Spacing, TabBarHeight, Typography } from '@/constants/theme';
import { profileData } from '@/data/mockData';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingTop: insets.top + Spacing.sm,
        paddingBottom: TabBarHeight + insets.bottom + Spacing.xxxl,
        paddingHorizontal: Spacing.lg,
      }}>
      <View style={styles.topBar}>
        <Pressable
          onPress={() => router.push('/chat/digital-persona')}
          style={({ pressed }) => [styles.trainBtn, { opacity: pressed ? 0.7 : 1 }]}>
          <Ionicons name="sparkles" size={16} color={Colors.textPrimary} />
          <Text style={styles.trainText}>Train AI Chat</Text>
        </Pressable>
        <PillButton label="Edit" icon="create-outline" style={styles.editBtn} />
        <IconButton icon="options-outline" />
        <View style={styles.bellWrap}>
          <IconButton icon="notifications-outline" />
          <BadgeIcon count={2} />
        </View>
        <IconButton icon="ellipsis-vertical" />
      </View>

      <View style={styles.heroCard}>
        <Image source={{ uri: profileData.heroImage }} style={styles.heroImage} />
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={styles.heroGradient} />
        <View style={styles.statsOverlays}>
        <StatsOverlayRow stats={profileData.stats} />
        <StatsOverlayRow stats={profileData.stats} />
        </View>
        
        {/* <Pressable style={({ pressed }) => [styles.gridBtn, { opacity: pressed ? 0.7 : 1 }]}>
          <Ionicons name="grid-outline" size={18} color={Colors.textPrimary} />
        </Pressable> */}
        <View style={styles.bottomOverlay}>
          <LocationPill location={profileData.location} showFilter blurred />
          <BlurPill style={styles.profileBar} intensity={80}>
            <View style={styles.profileRow}>
              <Avatar uri={profileData.avatar} size={40} />
              <View style={styles.profileInfo}>
                <View style={styles.nameRow}>
                  <Text style={styles.name}>{profileData.name}</Text>
                  {profileData.verified ? <VerifiedBadge /> : null}
                </View>
                <Text style={styles.subtitle}>{profileData.subtitle}</Text>
              </View>
              <View style={styles.followers}>
                <View>
                <Text style={styles.followersText}>{profileData.followers}</Text>
                <Text style={styles.followersText}>Followers</Text>
                </View>
               
                <Ionicons name="logo-instagram" size={28} color={Colors.textSecondary} />
              </View>
            </View>
          </BlurPill>
          <View style={styles.actionRow}>
            <PillButton label="View Profile" icon="eye-outline" flex={1} />
            <PillButton label="All Cards" icon="albums-outline" flex={1} />
            <PillButton label="Share" icon="share-outline" flex={1} />
          </View>
        </View>
      </View>

      <SectionHeader
        title={`DP Conversations ${profileData.dpConversationsCount}`}
        actionLabel="See all >"
        style={styles.sectionHeader}
      />
      <View style={styles.dpCard}>
        <View style={styles.greenDot} />
        <Text style={styles.dpText}>
          <Text style={styles.dpBold}>{profileData.dpConversation.type}: </Text>
          {profileData.dpConversation.text}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  trainBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  trainText: {
    ...Typography.caption,
    color: Colors.textPrimary,
  },
  editBtn: {
    paddingHorizontal: 12,
  },
  bellWrap: {
    position: 'relative',
  },
  heroCard: {
    borderRadius: BorderRadius.large,
    overflow: 'hidden',
    aspectRatio: 3 / 4,
    backgroundColor: Colors.card,
    marginBottom: Spacing.xxl,
    width: '100%',
  },
  heroImage: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
  heroGradient: {
    ...StyleSheet.absoluteFill,
  },
  gridBtn: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  profileBar: {
    borderRadius: BorderRadius.medium,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  profileInfo: {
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
  },
  followers: {
    alignItems: 'flex-end',
    flexDirection: 'row',
   marginLeft: 8,
   gap:4
  },
  followersText: {
    ...Typography.caption,
    color: Colors.textPrimary,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  sectionHeader: {
    marginTop: Spacing.sm,
  },
  dpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.medium,
    padding: Spacing.md,
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.green,
  },
  dpText: {
    ...Typography.body,
    color: Colors.textSecondary,
    flex: 1,
  },
  dpBold: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  statsOverlays:{
    flexDirection: 'row',
    marginLeft:6
  }
});
