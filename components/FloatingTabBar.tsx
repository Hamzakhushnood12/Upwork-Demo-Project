import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Image, Platform, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BadgeIcon } from '@/components/BadgeIcon';
import { tabBadges } from '@/data/mockData';
import { BorderRadius, Colors, Spacing } from '@/constants/theme';
import { imageUrl } from '@/utils/text';

const TAB_CONFIG = [
  { name: 'index', icon: 'person' as const, useAvatar: true },
  { name: 'network', icon: 'people' as const },
  { name: 'messages', icon: 'paper-plane' as const, elevated: true },
  { name: 'contacts', icon: 'chatbubble' as const },
  { name: 'search', icon: 'search' as const },
];

const BADGE_MAP: Record<string, number> = {
  index: tabBadges.profile,
  network: tabBadges.network,
  messages: tabBadges.messages,
  contacts: tabBadges.contacts,
  search: tabBadges.search,
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function FloatingTabBar({ state, navigation }: any) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrapper, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      <BlurView intensity={80} tint="dark" style={styles.bar}>
        {state.routes.map((route: { key: string; name: string }, index: number) => {
          const isFocused = state.index === index;
          const config = TAB_CONFIG[index];
          const badge = BADGE_MAP[route.name] ?? 0;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              style={({ pressed }) => [
                styles.tab,
                config?.elevated && styles.elevatedTab,
                isFocused && styles.tabActive,
                { opacity: pressed ? 0.7 : 1 },
              ]}>
              <View style={styles.iconWrap}>
                {config?.useAvatar ? (
                  <Image
                    source={{ uri: imageUrl('ariana-avatar', 32, 32) }}
                    style={[styles.avatar, isFocused && styles.avatarActive]}
                  />
                ) : (
                  <Ionicons
                    name={config?.icon ?? 'ellipse'}
                    size={config?.elevated ? 22 : 20}
                    color={isFocused ? Colors.textPrimary : Colors.textSecondary}
                  />
                )}
                <BadgeIcon count={badge} />
              </View>
            </Pressable>
          );
        })}
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: Spacing.lg,
    right: Spacing.lg,
    bottom: 0,
  },
  bar: {
    flexDirection: 'row',
    backgroundColor: Platform.OS === 'android' ? 'rgba(20,20,20,0.9)' : 'rgba(28,28,30,0.75)',
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    overflow: 'hidden',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xs,
  },
  elevatedTab: {
    backgroundColor: Colors.cardElevated,
    borderRadius: BorderRadius.pill,
    marginHorizontal: 2,
  },
  tabActive: {},
  iconWrap: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  avatarActive: {
    borderColor: Colors.green,
  },
});
