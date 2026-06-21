import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BadgeIcon } from '@/components/BadgeIcon';
import { ConversationRow } from '@/components/ConversationRow';
import { IconButton } from '@/components/IconButton';
import { BorderRadius, Colors, FontFamily, Spacing, TabBarHeight, Typography } from '@/constants/theme';
import { conversations } from '@/data/mockData';

export default function MessagesScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'Primary' | 'Requests'>('Primary');
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All', badge: 2 },
    { id: 'direct', label: 'Direct', badge: 2 },
    { id: 'dp', label: 'Digital Persona', icon: true },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top + Spacing.sm }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>
        <View style={styles.headerActions}>
          <IconButton icon="search" />
          <IconButton icon="create-outline" />
        </View>
      </View>

      <View style={styles.tabs}>
        {(['Primary', 'Requests'] as const).map((tab) => (
          <Pressable
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={({ pressed }) => [
              styles.tab,
              activeTab === tab && styles.tabActive,
              { opacity: pressed ? 0.7 : 1 },
            ]}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.filterRow}>
        {filters.map((filter) => (
          <Pressable
            key={filter.id}
            onPress={() => setActiveFilter(filter.id)}
            style={({ pressed }) => [
              styles.filterChip,
              activeFilter === filter.id && styles.filterChipActive,
              { opacity: pressed ? 0.7 : 1 },
            ]}>
            <Text style={[styles.filterText, activeFilter === filter.id && styles.filterTextActive]}>
              {filter.label}
            </Text>
            {filter.badge ? <BadgeIcon count={filter.badge} /> : null}
          </Pressable>
        ))}
        <IconButton icon="options-outline" style={styles.filterIcon} />
      </View>

      <FlashList
        data={conversations}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingHorizontal: Spacing.lg,
          paddingBottom: TabBarHeight + insets.bottom + Spacing.xxxl,
        }}
        renderItem={({ item }) => <ConversationRow conversation={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: 32,
    fontFamily: FontFamily.bold,
    color: Colors.textPrimary,
  },
  headerActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    marginHorizontal: Spacing.lg,
    padding: 4,
    marginBottom: Spacing.md,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: BorderRadius.pill,
  },
  tabActive: {
    backgroundColor: Colors.cardElevated,
  },
  tabText: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  tabTextActive: {
    color: Colors.textPrimary,
    fontFamily: FontFamily.semiBold,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    position: 'relative',
  },
  filterChipActive: {
    backgroundColor: Colors.cardElevated,
  },
  filterText: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  filterTextActive: {
    color: Colors.textPrimary,
  },
  filterIcon: {
    marginLeft: 'auto',
  },
});
