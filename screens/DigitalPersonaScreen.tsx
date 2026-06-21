import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { MessageInputBar } from '@/components/MessageInputBar';
import { TypingIndicator } from '@/components/TypingIndicator';
import { BorderRadius, Colors, FontFamily, Spacing, Typography } from '@/constants/theme';
import { digitalPersonaData } from '@/data/mockData';
import { useMockChat } from '@/hooks/useMockChat';

export default function DigitalPersonaScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'chat' | 'dp'>('dp');
  const { messages, isTyping, sendMessage } = useMockChat(digitalPersonaData.introMessage);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <BlurView intensity={80} tint="dark" style={[styles.header, { paddingTop: insets.top + Spacing.sm }]}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.closeBtn, { opacity: pressed ? 0.7 : 1 }]}>
          <Ionicons name="close" size={22} color={Colors.textPrimary} />
        </Pressable>
        <Avatar uri={digitalPersonaData.avatar} size={60} />
        <Text style={styles.personaLabel}>{digitalPersonaData.name}&apos;s Digital Persona</Text>
        <View style={styles.modeToggle}>
          <Pressable
            onPress={() => setMode('chat')}
            style={({ pressed }) => [
              styles.modeBtn,
              mode === 'chat' && styles.modeBtnActive,
              { opacity: pressed ? 0.7 : 1 },
            ]}>
            <Text style={[styles.modeText, mode === 'chat' && styles.modeTextActive]}>
              Chat with {digitalPersonaData.name}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setMode('dp')}
            style={({ pressed }) => [
              styles.modeBtn,
              mode === 'dp' && styles.modeBtnActive,
              { opacity: pressed ? 0.7 : 1 },
            ]}>
            <Ionicons name="sparkles" size={14} color={mode === 'dp' ? Colors.textPrimary : Colors.textSecondary} />
            <Text style={[styles.modeText, mode === 'dp' && styles.modeTextActive]}>Digital Persona</Text>
          </Pressable>
        </View>
      </BlurView>

      <ScrollView
        style={styles.chatArea}
        contentContainerStyle={styles.chatContent}>
        <Text style={styles.watermark}>{digitalPersonaData.watermark}</Text>
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[styles.bubbleWrap, msg.role === 'user' && styles.userWrap]}>
            <View style={[styles.bubble, msg.role === 'user' && styles.userBubble]}>
              <Text style={styles.bubbleText}>{msg.text}</Text>
              <View style={styles.bubbleFooter}>
                {msg.role === 'assistant' ? (
                  <Ionicons name="copy-outline" size={14} color={Colors.textTertiary} />
                ) : null}
                <Text style={styles.timestamp}>{msg.timestamp}</Text>
              </View>
            </View>
          </View>
        ))}
        {isTyping ? <TypingIndicator /> : null}
      </ScrollView>

      <View style={[styles.inputSection, { paddingBottom: insets.bottom + Spacing.sm }]}>
        <MessageInputBar
          value={input}
          onChangeText={setInput}
          onSend={handleSend}
          placeholder="Ask me anything"
          variant="gradient"
          showEmoji
          showSettings
        />
        <View style={styles.anonymousBanner}>
          <Ionicons name="happy-outline" size={14} color={Colors.textTertiary} />
          <Text style={styles.anonymousText}>Anonymous Mode is ON</Text>
          <Ionicons name="information-circle-outline" size={14} color={Colors.textTertiary} />
        </View>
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
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  closeBtn: {
    position: 'absolute',
    top: 56,
    right: Spacing.lg,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  personaLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
  },
  modeToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.pill,
    padding: 4,
    marginTop: Spacing.md,
    gap: 4,
  },
  modeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: BorderRadius.pill,
  },
  modeBtnActive: {
    backgroundColor: Colors.cardElevated,
  },
  modeText: {
    ...Typography.caption,
    fontFamily: FontFamily.medium,
    color: Colors.textSecondary,
  },
  modeTextActive: {
    color: Colors.textPrimary,
  },
  chatArea: {
    flex: 1,
  },
  chatContent: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xxxl,
  },
  watermark: {
    fontSize: 28,
    fontFamily: FontFamily.bold,
    color: 'rgba(255,255,255,0.08)',
    textAlign: 'center',
    marginBottom: Spacing.xxl,
    lineHeight: 36,
  },
  bubbleWrap: {
    marginBottom: Spacing.md,
    maxWidth: '85%',
  },
  userWrap: {
    alignSelf: 'flex-end',
  },
  bubble: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.large,
    padding: Spacing.md,
  },
  userBubble: {
    backgroundColor: Colors.cardElevated,
    borderRadius: BorderRadius.pill,
  },
  bubbleText: {
    ...Typography.body,
    color: Colors.textPrimary,
  },
  bubbleFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  timestamp: {
    ...Typography.micro,
    color: Colors.textTertiary,
  },
  inputSection: {
    paddingTop: Spacing.sm,
  },
  anonymousBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: Spacing.sm,
  },
  anonymousText: {
    ...Typography.micro,
    color: Colors.textTertiary,
  },
});
