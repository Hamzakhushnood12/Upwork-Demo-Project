import { FlashList } from '@shopify/flash-list';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AvatarStack } from '@/components/Avatar';
import { ConnectionRequestCard } from '@/components/ConnectionRequestCard';
import { FilterBar, TogglePillRow } from '@/components/FilterBar';
import { GradientGlowButton } from '@/components/GradientGlowButton';
import { IconButton } from '@/components/IconButton';
import { InterestChipRow } from '@/components/InterestChipRow';
import { BorderRadius, Colors, FontFamily, Spacing, TabBarHeight, Typography } from '@/constants/theme';
import { connectionRequests, contactsMeta, interestChips } from '@/data/mockData';
import { imageUrl } from '@/utils/text';

export default function ContactsScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('connections');
  const [activeView, setActiveView] = useState('List');
  const [activeChip, setActiveChip] = useState('tennis');

  return (
    <View style={[styles.container, { paddingTop: insets.top + Spacing.sm }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Contacts</Text>
        <View style={styles.headerActions}>
          <GradientGlowButton icon="search" />
          <IconButton icon="add" />
        </View>
      </View>

      <View>
        <View style={styles.togglePillRow}>
        <TogglePillRow
          activeId={activeTab}
          onChange={setActiveTab}
          options={[
            { id: 'saved', label: `Saved Contacts ${contactsMeta.savedCount}`, icon: 'person-outline' },
            { id: 'connections', label: `MIRRA Connections ${contactsMeta.connectionsCount}`, badge: contactsMeta.connectionsCount },
          ]}
        />
</View>
        <FilterBar
          location={contactsMeta.location}
          viewOptions={['Grid', 'List', 'Map']}
          activeView={activeView}
          onViewChange={setActiveView}
        />

        <InterestChipRow chips={interestChips} activeId={activeChip} onSelect={setActiveChip} />

        <View style={styles.requestBanner}>
          <View style={styles.requestLeft}>
            <View style={styles.requestTitleRow}>
              <Text style={styles.requestTitle}>Connection Requests</Text>
              <View style={styles.yellowDot} />
            </View>
            <Text style={styles.requestSub}>
              You have {contactsMeta.requestCount} new connection requests
            </Text>
          </View>
          <AvatarStack uris={[imageUrl('evan', 32, 32), imageUrl('chelsea', 32, 32)]} size={28} />
        </View>

        <FlashList
          data={connectionRequests}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            paddingBottom: TabBarHeight + insets.bottom + Spacing.xxxl,
          }}
          renderItem={({ item }) => <ConnectionRequestCard request={item} />}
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
  title: {
    fontSize: 32,
    fontFamily: FontFamily.bold,
    color: Colors.textPrimary,
  },
  headerActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  requestBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.medium,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  requestLeft: {
    flex: 1,
  },
  requestTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  requestTitle: {
    ...Typography.headingMedium,
    color: Colors.textPrimary,
  },
  yellowDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.warning,
  },
  requestSub: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  togglePillRow: 
    { justifyContent: 'center', alignItems: 'center', borderRadius: BorderRadius.medium}
});
