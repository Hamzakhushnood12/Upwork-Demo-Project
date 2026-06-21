import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SearchResultCard } from '@/components/SearchResultCard';
import { BorderRadius, Colors, FontFamily, Spacing, TabBarHeight, Typography } from '@/constants/theme';
import { useSearch } from '@/hooks/useSearch';

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const { query, setQuery, results, debouncedQuery } = useSearch();
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredResults = results.filter((item) => {
    if (activeFilter === 'people') return item.type === 'network';
    if (activeFilter === 'connections') return item.type === 'contact';
    return true;
  });

  return (
    <View style={[styles.container, { paddingTop: insets.top + Spacing.sm }]}>
      <Text style={styles.title}>Search</Text>

      <View style={styles.searchInputWrap}>
        <Ionicons name="search" size={20} color={Colors.textSecondary} />
        <TextInput
          style={styles.searchInput}
          value={query}
          onChangeText={setQuery}
          placeholder="Search people, locations, interests..."
          placeholderTextColor={Colors.textTertiary}
          autoFocus
        />
      </View>

      <View style={styles.filters}>
        {[
          { id: 'all', label: 'All' },
          { id: 'people', label: 'People' },
          { id: 'connections', label: 'Connections' },
        ].map((filter) => (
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
          </Pressable>
        ))}
      </View>

      {debouncedQuery && filteredResults.length === 0 ? (
        <Text style={styles.empty}>No results found</Text>
      ) : null}

      <FlashList
        data={filteredResults}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingHorizontal: Spacing.lg,
          paddingBottom: TabBarHeight + insets.bottom + Spacing.xxxl,
        }}
        renderItem={({ item }) => <SearchResultCard result={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.lg,
  },
  title: {
    fontSize: 32,
    fontFamily: FontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
  searchInputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  searchInput: {
    flex: 1,
    ...Typography.body,
    color: Colors.textPrimary,
  },
  filters: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: BorderRadius.pill,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterChipActive: {
    backgroundColor: Colors.textPrimary,
    borderColor: Colors.textPrimary,
  },
  filterText: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  filterTextActive: {
    color: Colors.background,
  },
  empty: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: Spacing.xxxl,
  },
});
