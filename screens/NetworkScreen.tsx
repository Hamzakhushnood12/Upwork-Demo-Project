import { useState } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FilterBar } from '@/components/FilterBar';
import { GradientBorderCard } from '@/components/GradientBorderCard';
import { GradientGlowButton } from '@/components/GradientGlowButton';
import { InterestChipRow } from '@/components/InterestChipRow';
import { NetworkUserCard } from '@/components/NetworkUserCard';
import { Colors, FontFamily, Spacing, TabBarHeight, Typography } from '@/constants/theme';
import { interestChips, networkMeta, networkUsers } from '@/data/mockData';
import { FlashList } from '@shopify/flash-list';

export default function NetworkScreen() {
  const insets = useSafeAreaInsets();
  const [activeView, setActiveView] = useState('Card');
  const [activeChip, setActiveChip] = useState('tennis');
  const screenWidth = Dimensions.get('window').width;
  const cardWidth = screenWidth - Spacing.lg * 2;

  return (
    <View style={[styles.container, { paddingTop: insets.top + Spacing.sm }]}>
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <View style={styles.mLogo}>
            <Text style={styles.mText}>M</Text>
          </View>
          <Text style={styles.title}>MIRRA Network</Text>
          <View style={styles.memberBadge}>
            <Text style={styles.memberText}>{networkMeta.memberCount}</Text>
          </View>
        </View>
        <GradientGlowButton icon="search" />
      </View>

      <View style={styles.content}>
        <FilterBar
          location={networkMeta.location}
          viewOptions={['Card', 'Map']}
          activeView={activeView}
          onViewChange={setActiveView}
        />
        <InterestChipRow chips={interestChips} activeId={activeChip} onSelect={setActiveChip} />

        <FlashList
          data={networkUsers}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            paddingBottom: TabBarHeight + insets.bottom + Spacing.xxxl,
          }}
          renderItem={({ item }) => (
            <GradientBorderCard width={cardWidth} style={{ marginBottom: Spacing.lg }}>
              <NetworkUserCard    user={item} width={cardWidth} />
            </GradientBorderCard>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  mLogo: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mText: {
    fontSize: 16,
    fontFamily: FontFamily.bold,
    color: Colors.background,
  },
  title: {
    ...Typography.headingMedium,
    color: Colors.textPrimary,
  },
  memberBadge: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  memberText: {
    ...Typography.micro,
    color: Colors.textSecondary,
  },
  content: {
    flex: 1,
  },
});
