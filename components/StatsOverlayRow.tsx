import { StyleSheet, Text, View } from 'react-native';

import { BorderRadius, Colors, FontFamily, Spacing, Typography } from '@/constants/theme';

import { BlurPill } from './BlurPill';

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
    <BlurPill style={styles.container} intensity={40}>
      <View style={styles.row}>
        {stats.slice(0, 1).map((stat, index) => (
          <View key={stat.label} style={styles.statWrapper}>
            {/* {index > 0 ? <Divider vertical style={styles.divider} /> : null} */}
            <Text style={[styles.value]}>{stat.value}</Text>
            <View style={styles.stat}>
              <Text style={styles.label}>{stat.label}</Text>
              <View style={{flexDirection: 'row', alignItems: 'center', gap: 4}}>
              <Text style={styles.period}>{stat.period}</Text>
              <Text style={styles.change}>↑ {stat.change}</Text>
              </View>
             
            </View>
          </View>
          
        ))}
      </View>
    </BlurPill>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.large,
    marginHorizontal: Spacing.xs,
    marginTop: Spacing.md,
    borderColor: 'transparent',
    width: '50%',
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
