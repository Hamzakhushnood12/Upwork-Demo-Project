import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { ReactionPills } from '@/components/ReactionPills';
import { BorderRadius, Colors, Spacing, Typography } from '@/constants/theme';
import { GroupMessage } from '@/data/mockData';

interface ChatBubbleProps {
  message: GroupMessage;
}

export function ChatBubble({ message }: ChatBubbleProps) {
  if (message.type === 'outgoing') {
    return (
      <View style={styles.outgoingWrap}>
        <View style={styles.outgoingBubble}>
          <Text style={styles.outgoingText}>{message.text}</Text>
          <View style={styles.footer}>
            <Text style={styles.timestamp}>{message.timestamp}</Text>
            {message.read ? (
              <Ionicons name="checkmark-done" size={14} color={Colors.green} />
            ) : null}
          </View>
        </View>
      </View>
    );
  }

  if (message.type === 'mention') {
    return (
      <View style={styles.incomingWrap}>
        {message.avatar ? <Avatar uri={message.avatar} size={32} /> : null}
        <View style={styles.incomingContent}>
          {message.sender ? <Text style={styles.sender}>{message.sender}</Text> : null}
          <View style={styles.incomingBubble}>
            {message.mention ? (
              <Text style={styles.mention}>{message.mention}</Text>
            ) : null}
            <Text style={styles.incomingText}>{message.text}</Text>
            <Text style={styles.timestamp}>{message.timestamp}</Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.incomingWrap}>
      {message.avatar ? <Avatar uri={message.avatar} size={32} /> : null}
      <View style={styles.incomingContent}>
        {message.sender ? <Text style={styles.sender}>{message.sender}</Text> : null}
        <View style={styles.incomingBubble}>
          <Text style={styles.incomingText}>{message.text}</Text>
          <Text style={styles.timestamp}>{message.timestamp}</Text>
        </View>
        {message.reactions ? <ReactionPills reactions={message.reactions} /> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  incomingWrap: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  incomingContent: {
    flex: 1,
    maxWidth: '80%',
  },
  sender: {
    ...Typography.micro,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  incomingBubble: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.large,
    borderTopLeftRadius: 4,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  incomingText: {
    ...Typography.body,
    color: Colors.textPrimary,
  },
  mention: {
    ...Typography.caption,
    color: Colors.blue,
    marginBottom: 4,
  },
  outgoingWrap: {
    alignItems: 'flex-end',
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  outgoingBubble: {
    backgroundColor: Colors.cardElevated,
    borderRadius: BorderRadius.large,
    borderTopRightRadius: 4,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    maxWidth: '80%',
  },
  outgoingText: {
    ...Typography.body,
    color: Colors.textPrimary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
    marginTop: Spacing.xs,
  },
  timestamp: {
    ...Typography.micro,
    color: Colors.textTertiary,
    alignSelf: 'flex-end',
    marginTop: Spacing.xs,
  },
});
