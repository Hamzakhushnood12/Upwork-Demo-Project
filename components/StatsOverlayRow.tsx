import { StyleSheet, Text, View } from 'react-native';

import { BorderRadius, Colors, FontFamily, Spacing, Typography } from '@/constants/theme';

import { BlurPill } from './BlurPill';
import { Divider } from './Divider';

interface StatItem {
  value: string;
  label: string;
  period: string;
  change: string;
}

interface StatsOverlayRowProps {
  stats: StatItem[];
}

export function StatsOverlayRow({ stats }: StatsOverlayRowProps) {
  return (
    <BlurPill style={styles.container} intensity={80}>
      <View style={styles.row}>
        {stats.map((stat, index) => (
          <View key={stat.label} style={styles.statWrapper}>
            {index > 0 ? <Divider vertical style={styles.divider} /> : null}
            <View style={styles.stat}>
              <Text style={styles.value}>{stat.value}</Text>
              <Text style={styles.label}>{stat.label}</Text>
              <Text style={styles.period}>{stat.period}</Text>
              <Text style={styles.change}>↑ {stat.change}</Text>
            </View>
          </View>
        ))}
      </View>
    </BlurPill>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.medium,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs,
  },
  statWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  divider: {
    marginHorizontal: Spacing.xs,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  value: {
    ...Typography.headingMedium,
    color: Colors.textPrimary,
  },
  label: {
    fontSize: 9,
    fontFamily: FontFamily.medium,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  period: {
    ...Typography.micro,
    color: Colors.textTertiary,
    marginTop: 2,
  },
  change: {
    ...Typography.micro,
    color: Colors.green,
    marginTop: 2,
  },
});
