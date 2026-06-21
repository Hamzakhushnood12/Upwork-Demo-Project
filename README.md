# MIRRA App

Pixel-perfect React Native + Expo clone of the MIRRA social networking app.

## Tech Stack

- React Native + Expo SDK 56
- expo-router (file-based navigation)
- react-native-skia (gradient borders)
- expo-blur (glassmorphism)
- @expo-google-fonts/inter
- react-native-reanimated
- @shopify/flash-list
- expo-linear-gradient

## Screens

1. **Profile** — Hero card with glass stats overlay, DP conversations
2. **Network** — Discovery feed with gradient-bordered user cards
3. **Messages** — Conversation list with DP routing pills
4. **Contacts** — Connection requests and contact cards
5. **Search** — Live search over network + contacts mock data
6. **Digital Persona Chat** — Mock AI chat (Claude API ready via `.env.example`)
7. **Group Chat** — Community chat with reactions and inline profile cards

## Getting Started

**Important:** If the project lives in `~/Documents` (iCloud), `expo start` may hang forever. Move or clone the repo to a local folder first, e.g. `~/Developer/Upwork-Demo-Project`.

```bash
npm install
npm run start:device   # tunnel — best for physical iPhone (Expo Go)
# or
npm run start          # LAN — same Wi‑Fi required
```

Press `i` for iOS simulator, or scan the QR code with **Expo Go** on your iPhone.

## Project Structure

```
app/           # expo-router routes
screens/       # Screen components
components/    # Reusable UI
constants/     # theme.ts design tokens
data/          # mockData.ts
hooks/         # useMockChat, useSearch
```
