import React, { createContext, useReducer, useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, StatusBar,
  TouchableOpacity, Animated, Platform,
} from 'react-native';
import { useFonts, PressStart2P_400Regular } from '@expo-google-fonts/press-start-2p';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import * as Haptics from 'expo-haptics';

import HomeScreen from './src/screens/HomeScreen';
import JourneyScreen from './src/screens/JourneyScreen';
import AlbumScreen from './src/screens/AlbumScreen';
import { loadGame, saveGame } from './src/utils/storage';
import { INITIAL_GAME_STATE, LOCATIONS } from './src/data/gameData';

SplashScreen.preventAutoHideAsync();

// ── Game Context ─────────────────────────────────────────────────────────────
export const GameContext = createContext(null);

function gameReducer(state, action) {
  switch (action.type) {
    case 'LOAD_SAVE':
      return action.data;

    case 'PACK_ITEM': {
      const { itemId } = action;
      if (state.inventory[itemId] <= 0) return state;
      return {
        ...state,
        inventory: { ...state.inventory, [itemId]: state.inventory[itemId] - 1 },
        packed: { ...state.packed, [itemId]: (state.packed[itemId] || 0) + 1 },
      };
    }

    case 'UNPACK_ITEM': {
      const { itemId } = action;
      if ((state.packed[itemId] || 0) <= 0) return state;
      return {
        ...state,
        packed: { ...state.packed, [itemId]: state.packed[itemId] - 1 },
        inventory: { ...state.inventory, [itemId]: state.inventory[itemId] + 1 },
      };
    }

    case 'START_JOURNEY': {
      const { locationId } = action;
      const location = LOCATIONS.find(l => l.id === locationId);
      if (!location || !state.pikachu.isHome) return state;

      const now = Date.now();
      const durationMs = location.durationMinutes * 60 * 1000;

      return {
        ...state,
        pikachu: { ...state.pikachu, isHome: false, mood: 'excited' },
        journey: {
          locationId,
          startTime: now,
          endTime: now + durationMs,
          packed: { ...state.packed },
        },
        packed: { oran: 0, pecha: 0, sitrus: 0 },
      };
    }

    case 'COMPLETE_JOURNEY': {
      const { rewards, locationId } = action;
      const location = LOCATIONS.find(l => l.id === locationId);

      const newInventory = { ...state.inventory };
      for (const [berry, count] of Object.entries(rewards.berries || {})) {
        newInventory[berry] = (newInventory[berry] || 0) + count;
      }

      const newPostcard = rewards.postcard
        ? {
            locationId,
            postcard: location?.postcard || 'forest',
            message: rewards.message,
            date: new Date().toLocaleDateString('zh-CN'),
            rewards,
          }
        : null;

      return {
        ...state,
        pikachu: {
          ...state.pikachu,
          isHome: true,
          mood: 'happy',
          totalJourneys: state.pikachu.totalJourneys + 1,
          happiness: Math.min(100, (state.pikachu.happiness || 80) + 10),
        },
        journey: null,
        inventory: newInventory,
        coins: state.coins + (rewards.coins || 0),
        postcards: newPostcard
          ? [newPostcard, ...(state.postcards || [])]
          : state.postcards || [],
      };
    }

    default:
      return state;
  }
}

// ── Root App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [fontsLoaded, fontError] = useFonts({ PressStart2P_400Regular });
  const [screen, setScreen] = useState('home');
  const [gameLoaded, setGameLoaded] = useState(false);
  const [state, dispatch] = useReducer(gameReducer, INITIAL_GAME_STATE);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const prevScreen = useRef(screen);

  // Load saved game on startup
  useEffect(() => {
    loadGame().then(saved => {
      dispatch({ type: 'LOAD_SAVE', data: saved });

      // If Pikachu is on a journey that should have ended, auto-complete it
      if (saved.journey && Date.now() >= saved.journey.endTime) {
        const location = LOCATIONS.find(l => l.id === saved.journey.locationId);
        if (location) {
          setTimeout(() => {
            dispatch({
              type: 'COMPLETE_JOURNEY',
              rewards: generateAutoRewards(location),
              locationId: location.id,
            });
          }, 500);
        }
      }

      setGameLoaded(true);
    });
  }, []);

  // Auto-save whenever state changes
  useEffect(() => {
    if (gameLoaded) {
      saveGame(state);
    }
  }, [state, gameLoaded]);

  // Hide splash when fonts and game are ready
  useEffect(() => {
    if ((fontsLoaded || fontError) && gameLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError, gameLoaded]);

  // Screen transition animation
  function navigate(newScreen) {
    if (newScreen === screen) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    Animated.sequence([
      Animated.timing(slideAnim, { toValue: -30, duration: 100, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
    ]).start();

    prevScreen.current = screen;
    setScreen(newScreen);
  }

  if (!fontsLoaded && !fontError) return null;

  const SCREEN_ICONS = { home: '🏠', journey: '🌟', album: '📮' };
  const SCREEN_LABELS = { home: '家', journey: '旅行', album: '相册' };

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      <SafeAreaView style={styles.root}>
        <ExpoStatusBar style='light' />

        {/* ── Top Header ─────────────────────────────────────────────── */}
        <View style={styles.header}>
          <Text style={styles.headerEmoji}>⚡</Text>
          <Text style={styles.headerTitle}>皮卡丘的旅行</Text>
          <View style={styles.headerRight}>
            <Text style={styles.coinText}>💰{state.coins}G</Text>
          </View>
        </View>

        {/* ── Main Screen Content ────────────────────────────────────── */}
        <Animated.View
          style={[styles.screenWrapper, { transform: [{ translateY: slideAnim }] }]}
        >
          {screen === 'home' && <HomeScreen navigate={navigate} />}
          {screen === 'journey' && <JourneyScreen navigate={navigate} />}
          {screen === 'album' && <AlbumScreen navigate={navigate} />}
        </Animated.View>

        {/* ── Bottom Tab Bar ─────────────────────────────────────────── */}
        <View style={styles.tabBar}>
          {['home', 'journey', 'album'].map(s => (
            <TouchableOpacity
              key={s}
              style={[styles.tab, screen === s && styles.tabActive]}
              onPress={() => navigate(s)}
            >
              <Text style={styles.tabIcon}>{SCREEN_ICONS[s]}</Text>
              <Text
                style={[
                  styles.tabLabel,
                  { color: screen === s ? '#f8d030' : '#707090' },
                ]}
              >
                {SCREEN_LABELS[s]}
              </Text>
              {s === 'journey' && state.journey && !state.pikachu.isHome && (
                <View style={styles.journeyDot} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </SafeAreaView>
    </GameContext.Provider>
  );
}

function generateAutoRewards(location) {
  const r = location.rewards;
  const randBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const berries = {};
  for (const [berry, range] of Object.entries(r.berries)) {
    const count = randBetween(range[0], range[1]);
    if (count > 0) berries[berry] = count;
  }
  return {
    berries,
    coins: randBetween(r.coins[0], r.coins[1]),
    postcard: Math.random() < r.postcardChance,
    message: '皮卡丘带着快乐回来了！',
  };
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#12122a',
    borderBottomWidth: 2,
    borderBottomColor: '#2d2d4e',
  },
  headerEmoji: {
    fontSize: 18,
    marginRight: 8,
  },
  headerTitle: {
    fontFamily: 'PressStart2P_400Regular',
    fontSize: 11,
    color: '#f8d030',
    flex: 1,
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  coinText: {
    fontFamily: 'PressStart2P_400Regular',
    fontSize: 9,
    color: '#f8f8f8',
  },
  screenWrapper: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#12122a',
    borderTopWidth: 2,
    borderTopColor: '#2d2d4e',
    paddingBottom: Platform.OS === 'ios' ? 0 : 4,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    position: 'relative',
  },
  tabActive: {
    borderTopWidth: 2,
    borderTopColor: '#f8d030',
  },
  tabIcon: {
    fontSize: 22,
  },
  tabLabel: {
    fontFamily: 'PressStart2P_400Regular',
    fontSize: 7,
    marginTop: 2,
  },
  journeyDot: {
    position: 'absolute',
    top: 6,
    right: 20,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#f8d030',
  },
});
