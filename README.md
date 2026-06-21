# 皮卡丘的旅行 ⚡

A pixel art idle game inspired by Travel Frog, featuring Pikachu in GBA Pokémon RSE style.

## Play Immediately on iPhone

1. Install **Expo Go** from the App Store on your iPhone
2. Clone this repo and run:
   ```
   npm install
   npx expo start
   ```
3. Scan the QR code with your iPhone camera (or Expo Go app)
4. The game opens instantly!

## Gameplay

- 🏠 **Home**: Pikachu sits in a cozy pixel art room
- 🎒 **Pack items**: Tap berries to pack them in Pikachu's bag
- 🗺️ **Choose destination**: Viridian Forest, Cerulean Cape, or Mt. Moon
- ⚡ **Journey**: Pikachu travels and sends back postcards
- 📮 **Album**: Collect all postcards from Pikachu's adventures

## Art Style

- GBA Pokémon Ruby/Sapphire/Emerald pixel art aesthetic
- 16x20 Pikachu sprite rendered at 5x scale
- Press Start 2P pixel font
- RSE-inspired room interior with wallpaper, wooden floors, bookshelf

## Tech Stack

- React Native + Expo (iOS-first)
- react-native-svg for pixel art rendering
- AsyncStorage for game saves
- @expo-google-fonts/press-start-2p for GBA font

## Build Standalone IPA

```bash
npm install -g eas-cli
eas login
eas build --platform ios --profile preview
```
