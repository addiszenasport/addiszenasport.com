# Addis Zena Sport · አዲስ ዜና ስፖርት

A football-focused mobile product foundation for Ethiopian news, transfers and matchday coverage. This repository contains an interactive React + TypeScript web preview and an in-app **React Native + Expo** starter blueprint with copyable native source, setup commands and an exportable README.

## Run the interactive preview

Requirements: Node.js 20 LTS or newer.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. For a production check:

```sh
npm run build
npm run preview
```

## Run the React Native foundation locally

1. Install Node.js 20 LTS and Expo Go on an Android or iOS device.
2. Create the native Expo project:

```sh
npx create-expo-app@latest addis-zena-sport
cd addis-zena-sport
npx expo install expo-video @react-native-async-storage/async-storage
npx expo start
```

3. Scan the QR code with Expo Go. Alternatively press `a` for an Android emulator or `i` for an iOS simulator on macOS. Use `npx expo start --tunnel` when device discovery is blocked by the network.
4. Open **Setup** in the interactive preview to inspect and copy the native root stack, bottom tabs, article card, match-clock hook, Expo Video adapter and provider contracts. **Download starter README** exports all of those blueprints and commands as Markdown.

## Product features

- **Daily News Feed:** featured full-viewport covers, breaking rail, category filters, progressive loading, full article reader, related stories, native share/clipboard fallback and persistent bookmarks.
- **Transfer Center:** confirmed deals, talks, rumours and renewals; club/player search, sorting, confidence scoring, source timelines and a persistent watchlist.
- **Live Hub:** clearly labelled stream-player placeholder plus a real local match engine. Timed events derive clocks, scores, commentary and statistics. Includes match selection, alerts, pause/resume, 1×/10×/30× playback and reset.
- **Library:** saved stories and tracked transfers with persisted state and useful empty states.
- **Global utilities:** cross-feed search, notification read state, deep-linkable articles, responsive bottom tabs and reduced-motion support.

All reports, deals, standings and match events are illustrative mock content. The live score tracker is explicitly a local simulator, not an official feed. No stream is connected; the native guide shows the Expo Video integration boundary.

## Preview folder structure

```text
src/
├── components/
│   ├── AppChrome.tsx       # Header, ticker, bottom tabs, search, alerts
│   └── ui.tsx              # Brand, crests, sheets, badges, reveals
├── data/
│   └── mockData.ts         # Shared authored articles, transfers, clubs, matches
├── hooks/
│   ├── useLiveMatches.ts   # Timed event/score/stat engine
│   └── usePersistentState.ts
├── screens/
│   ├── NewsScreen.tsx
│   ├── TransferScreen.tsx
│   ├── LiveScreen.tsx
│   └── LibraryScreens.tsx  # Saved library and native setup guide
├── utils/
├── App.tsx                 # Shared state and route composition
├── index.css               # Design tokens, typography and motion
└── types.ts                # Shared domain models
```

For the native target, use Expo Router's `app/(tabs)` routes, feature-oriented `src/components`, `src/hooks`, `src/services`, `src/data/mock`, `src/theme` and `src/types` folders. Provider interfaces allow mock repositories to be replaced by REST/WebSocket adapters without rewriting the screens. Keep private API keys on a backend and use short-lived signed URLs for authorized video streams.
