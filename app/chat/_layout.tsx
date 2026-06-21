import { Stack } from 'expo-router';

export default function ChatLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="digital-persona" options={{ presentation: 'modal' }} />
      <Stack.Screen name="group" />
    </Stack>
  );
}
