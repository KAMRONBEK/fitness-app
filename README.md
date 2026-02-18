# 💪 FitPro — Fitness Subscription App

A premium dark-themed fitness app with monthly workout videos and a mock subscription model. Built with **Expo**, **TypeScript**, **Expo Router**, and **expo-video**.

> 🇺🇿 Uzbek (default) & 🇷🇺 Russian localization included.

## Features

- **Monthly Workout Library** — Videos grouped by month with lock/unlock status
- **Mock Subscription** — Purchase individual months (stored locally via AsyncStorage)
- **Selective Access** — Buying March does NOT unlock February
- **Video Player** — Full playback with `expo-video` for unlocked content, premium lock overlay otherwise
- **Free Previews** — First video of each month is free
- **Persistence** — Purchases survive app restarts
- **Language Toggle** — Switch between Uzbek and Russian from the Profile tab
- **Dark Theme** — Premium dark UI with gradient accents

## Screenshots

| Home | Month Detail | Subscribe |
|------|-------------|-----------|
| Month list with status badges | Video list with thumbnails | Mock paywall with features |

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Expo](https://expo.dev) (SDK 54) |
| Language | TypeScript |
| Navigation | [Expo Router](https://expo.github.io/router) v6 |
| Video | [expo-video](https://docs.expo.dev/versions/latest/sdk/video/) |
| Storage | [@react-native-async-storage/async-storage](https://react-native-async-storage.github.io/async-storage/) |
| Styling | React Native StyleSheet + expo-linear-gradient |

## Project Structure

```
app/
├── _layout.tsx              # Root layout (providers + stack)
├── (tabs)/
│   ├── _layout.tsx          # Tab navigator (Home + Profile)
│   ├── index.tsx            # Home screen — month list
│   └── profile.tsx          # Profile — purchases & language toggle
├── month/[id].tsx           # Month detail — video list
├── video/[id].tsx           # Video player
└── subscribe/[monthId].tsx  # Subscribe modal

src/
├── types.ts                 # TypeScript interfaces
├── data/mockData.ts         # Mock months & videos
├── services/storage.ts      # AsyncStorage wrapper
└── context/
    ├── SubscriptionContext.tsx  # Purchase state management
    └── I18nContext.tsx          # Uzbek/Russian translations

components/
├── MonthCard.tsx            # Month card with gradient & badges
├── VideoListItem.tsx        # Video row with thumbnail & lock
└── GradientButton.tsx       # Reusable gradient button
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Expo Go](https://expo.dev/go) app on your phone, or an Android emulator

### Install & Run

```bash
# Install dependencies
npm install

# Start the dev server
npx expo start

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios
```

### Build for Sharing

```bash
# Install EAS CLI
npm install -g eas-cli

# Create a shareable APK
npx eas build --platform android --profile preview
```

## Configuration

| Key | Value |
|-----|-------|
| Bundle ID (Android) | `com.softwhere.fitnessapp` |
| Expo Org | `softwhere` |
| Default Language | Uzbek (🇺🇿) |

## License

MIT
