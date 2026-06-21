import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar, AvatarStack } from '@/components/Avatar';
import { BadgeIcon } from '@/components/BadgeIcon';
import { VerifiedBadge } from '@/components/VerifiedBadge';
import { BorderRadius, Colors, FontFamily, Spacing, Typography } from '@/constants/theme';
import { Conversation } from '@/data/mockData';

interface ConversationRowProps {
  conversation: Conversation;
}

export function ConversationRow({ conversation }: ConversationRowProps) {
  const router = useRouter();

  const handlePress = () => {
    if (conversation.route === 'digital-persona') {
      router.push('/chat/digital-persona');
    } else if (conversation.route === 'group') {
      router.push('/chat/group');
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [styles.row, { opacity: pressed ? 0.7 : 1 }]}>
      {conversation.isGroup && conversation.groupAvatars ? (
        <AvatarStack uris={conversation.groupAvatars} size={48} />
      ) : (
        <Avatar uri={conversation.avatar} size={48} online={conversation.online} rounded="square" />
      )}
      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.nameRow}>
            {conversation.isGroup ? (
              <Ionicons name="people" size={14} color={Colors.textSecondary} style={styles.groupIcon} />
            ) : null}
            <Text style={styles.name}>{conversation.name}</Text>
            {conversation.verified ? <VerifiedBadge /> : null}
          </View>
          <Text style={styles.time}>{conversation.timestamp}</Text>
        </View>
        <Text style={styles.preview} numberOfLines={1}>
          {conversation.preview}
        </Text>
        {conversation.chatBadge || conversation.dpLabel ? (
          <View style={styles.pillRow}>
            {conversation.chatBadge ? (
              <View style={styles.pill}>
                <Text style={styles.pillText}>Chat</Text>
                <BadgeIcon count={conversation.chatBadge} />
              </View>
            ) : null}
            {conversation.dpLabel ? (
              <View style={styles.pill}>
                <Ionicons name="sparkles" size={12} color={Colors.textSecondary} />
                <Text style={styles.pillText}>→ {conversation.dpLabel}</Text>
              </View>
            ) : null}
          </View>
        ) : null}
        {conversation.location ? (
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={12} color={Colors.textTertiary} />
            <Text style={styles.location}>{conversation.location}</Text>
          </View>
        ) : null}
        {conversation.readReceipt ? (
          <Ionicons name="checkmark-done" size={14} color={Colors.green} style={styles.readReceipt} />
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingVertical: Spacing.md,
    gap: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  content: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupIcon: {
    marginRight: 4,
  },
  name: {
    ...Typography.headingMedium,
    color: Colors.textPrimary,
  },
  time: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  preview: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  pillRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
    gap: 4,
    position: 'relative',
  },
  pillText: {
    ...Typography.micro,
    color: Colors.textSecondary,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: Spacing.xs,
  },
  location: {
    ...Typography.micro,
    color: Colors.textTertiary,
  },
  readReceipt: {
    marginTop: Spacing.xs,
    alignSelf: 'flex-end',
  },
});
