import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ChatBubble } from '@/components/ChatBubble';
import { InlineProfileCard } from '@/components/InlineProfileCard';
import { MessageInputBar } from '@/components/MessageInputBar';
import { BorderRadius, Colors, Spacing, Typography } from '@/constants/theme';
import { groupChatData, GroupMessage } from '@/data/mockData';

export default function GroupChatScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [input, setInput] = useState('');
  const [showProfile, setShowProfile] = useState(false);

  const messages = [...groupChatData.messages].reverse();

  const renderItem = ({ item }: { item: GroupMessage }) => {
    if (item.type === 'profile' && item.profileData) {
      if (!showProfile) return null;
      return (
        <InlineProfileCard
          name={item.profileData.name}
          verified={item.profileData.verified}
          role={item.profileData.role}
          location={item.profileData.location}
          avatar={item.profileData.avatar}
          interests={item.profileData.interests}
          onClose={() => setShowProfile(false)}
        />
      );
    }

    if (item.sender === 'Olivia Brown') {
      return (
        <Pressable onPress={() => setShowProfile(true)}>
          <ChatBubble message={item} />
        </Pressable>
      );
    }

    return <ChatBubble message={item} />;
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.sm }]}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.7 : 1 }]}>
          <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
        </Pressable>
        <View style={styles.communityWrap}>
          <Image source={{ uri: groupChatData.avatar }} style={styles.communityImage} />
          <BlurView intensity={80} tint="dark" style={styles.communityPill}>
            <Ionicons name="people" size={14} color={Colors.textPrimary} />
            <View>
              <Text style={styles.communityName}>{groupChatData.name}</Text>
              <Text style={styles.communityMeta}>
                {groupChatData.members} • {groupChatData.online}
              </Text>
            </View>
          </BlurView>
        </View>
        <Pressable style={({ pressed }) => [styles.menuBtn, { opacity: pressed ? 0.7 : 1 }]}>
          <Ionicons name="ellipsis-vertical" size={20} color={Colors.textPrimary} />
        </Pressable>
      </View>

      <FlashList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingVertical: Spacing.md }}
        renderItem={renderItem}
      />

      <View style={[styles.inputWrap, { paddingBottom: insets.bottom + Spacing.sm }]}>
        <MessageInputBar
          value={input}
          onChangeText={setInput}
          onSend={() => setInput('')}
          placeholder="Write a message..."
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    gap: Spacing.sm,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.sm,
  },
  communityWrap: {
    flex: 1,
    alignItems: 'center',
  },
  communityImage: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.large,
  },
  communityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: -20,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  communityName: {
    ...Typography.caption,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  communityMeta: {
    ...Typography.micro,
    color: Colors.textSecondary,
  },
  menuBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.sm,
  },
  inputWrap: {
    paddingTop: Spacing.sm,
  },
});
