import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, Animated, Dimensions,
} from 'react-native';
import Svg, { Rect, G, Circle, Path, Text as SvgText } from 'react-native-svg';
import * as Haptics from 'expo-haptics';

import { GameContext } from '../../App';
import {
  PALETTES, PIKACHU_WALK_1, PIKACHU_WALK_2,
  POSTCARD_FOREST, POSTCARD_OCEAN, POSTCARD_CAVE,
} from '../data/sprites';
import { LOCATIONS, POSTCARD_MESSAGES } from '../data/gameData';
import { PixelArt } from '../components/PixelArt';
import { GameButton, DialogBox, GBAText } from '../components/GameButton';

const { width: SCREEN_W } = Dimensions.get('window');

// Map background colors per location type
const LOCATION_BG = {
  viridian_forest: { sky: '#78c8f8', ground: '#58c838', path: '#d4b070' },
  cerulean_cape: { sky: '#48a8f8', ground: '#2870e8', path: '#f0e898' },
  mt_moon: { sky: '#181828', ground: '#303048', path: '#606080' },
};

export default function JourneyScreen({ navigate }) {
  const { state, dispatch } = useContext(GameContext);
  const [timeLeft, setTimeLeft] = useState(0);
  const [progress, setProgress] = useState(0);
  const [returned, setReturned] = useState(false);
  const [rewards, setRewards] = useState(null);
  const [walkFrame, setWalkFrame] = useState(0);
  const pikachuX = useRef(new Animated.Value(-100)).current;

  const journey = state.journey;
  const location = journey ? LOCATIONS.find(l => l.id === journey.locationId) : null;

  // Walk animation - Pikachu walks across screen
  useEffect(() => {
    if (!journey) return;
    const frameTimer = setInterval(() => {
      setWalkFrame(f => (f + 1) % 2);
    }, 200);

    Animated.loop(
      Animated.sequence([
        Animated.timing(pikachuX, { toValue: SCREEN_W + 60, duration: 4000, useNativeDriver: true }),
        Animated.timing(pikachuX, { toValue: -100, duration: 0, useNativeDriver: true }),
      ])
    ).start();

    return () => clearInterval(frameTimer);
  }, [journey]);

  // Journey timer
  useEffect(() => {
    if (!journey || returned) return;

    const tick = () => {
      const now = Date.now();
      const end = journey.endTime;
      const remaining = Math.max(0, end - now);
      const total = journey.endTime - journey.startTime;
      const prog = Math.min(1, 1 - remaining / total);

      setTimeLeft(remaining);
      setProgress(prog);

      if (remaining <= 0 && !returned) {
        handleReturn();
      }
    };

    tick();
    const timer = setInterval(tick, 500);
    return () => clearInterval(timer);
  }, [journey, returned]);

  function handleReturn() {
    if (returned) return;
    setReturned(true);

    // Generate rewards
    const loc = LOCATIONS.find(l => l.id === journey.locationId);
    const earned = generateRewards(loc);
    setRewards(earned);

    dispatch({ type: 'COMPLETE_JOURNEY', rewards: earned, locationId: journey.locationId });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }

  if (!journey) {
    return (
      <View style={styles.container}>
        <DialogBox style={styles.noJourneyBox}>
          <GBAText size={9} center>皮卡丘在家里！</GBAText>
          <GBAText size={7} color='#606060' center style={{ marginTop: 6 }}>
            去准备旅行吧~
          </GBAText>
        </DialogBox>
        <View style={styles.backBtn}>
          <GameButton label='返回家' onPress={() => navigate('home')} color='#205090' />
        </View>
      </View>
    );
  }

  const bgColors = LOCATION_BG[journey.locationId] || LOCATION_BG.viridian_forest;
  const minutes = Math.floor(timeLeft / 60000);
  const seconds = Math.floor((timeLeft % 60000) / 1000);

  return (
    <View style={styles.container}>
      {/* Journey scene background */}
      <Svg width={SCREEN_W} height={240}>
        {/* Sky */}
        <Rect x={0} y={0} width={SCREEN_W} height={160} fill={bgColors.sky} />
        {/* Ground */}
        <Rect x={0} y={160} width={SCREEN_W} height={80} fill={bgColors.ground} />
        {/* Path */}
        <Rect x={0} y={168} width={SCREEN_W} height={32} fill={bgColors.path} />

        {/* Location-specific scenery */}
        <LocationScenery locationId={journey.locationId} screenW={SCREEN_W} />

        {/* Progress bar (as road) */}
        <Rect x={0} y={196} width={SCREEN_W * progress} height={4} fill='#f8d030' opacity={0.8} />
      </Svg>

      {/* Walking Pikachu */}
      <Animated.View
        style={[styles.walkerWrapper, { transform: [{ translateX: pikachuX }] }]}
      >
        <PixelArt
          art={walkFrame === 0 ? PIKACHU_WALK_1 : PIKACHU_WALK_2}
          palette={PALETTES.pikachu_walk}
          pixelSize={5}
        />
      </Animated.View>

      {/* Status panel */}
      {!returned ? (
        <DialogBox style={styles.statusBox}>
          <GBAText size={11} center color='#003878'>
            {location?.nameZH || '旅行中'}
          </GBAText>
          <GBAText size={9} center style={{ marginTop: 6 }}>
            {location?.emoji || '🌟'} {location?.description || ''}
          </GBAText>
          <View style={styles.timerRow}>
            <GBAText size={9} color='#183888'>
              剩余时间:
            </GBAText>
            <GBAText size={13} color='#e83030' style={{ marginLeft: 8 }}>
              {minutes}:{seconds.toString().padStart(2, '0')}
            </GBAText>
          </View>
          {/* Progress bar */}
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${Math.round(progress * 100)}%` }]} />
          </View>
          <GBAText size={7} color='#606060' center style={{ marginTop: 4 }}>
            {Math.round(progress * 100)}% 完成
          </GBAText>
        </DialogBox>
      ) : (
        <RewardPanel rewards={rewards} navigate={navigate} />
      )}
    </View>
  );
}

// ── Reward panel after journey ────────────────────────────────────────────────

function RewardPanel({ rewards, navigate }) {
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, tension: 80 }).start();
  }, []);

  if (!rewards) return null;

  return (
    <Animated.View style={[styles.rewardWrapper, { transform: [{ scale: scaleAnim }] }]}>
      <DialogBox>
        <GBAText size={12} center color='#003878'>
          皮卡丘回来了！⚡
        </GBAText>
        <GBAText size={9} center style={{ marginTop: 6, marginBottom: 10 }}>
          {rewards.message}
        </GBAText>
        <View style={styles.rewardItems}>
          {rewards.berries.oran > 0 && (
            <RewardItem emoji='🫐' count={rewards.berries.oran} label='木子果' />
          )}
          {rewards.berries.pecha > 0 && (
            <RewardItem emoji='🍑' count={rewards.berries.pecha} label='桃子果' />
          )}
          {rewards.berries.sitrus > 0 && (
            <RewardItem emoji='🍊' count={rewards.berries.sitrus} label='香橙果' />
          )}
          {rewards.coins > 0 && (
            <RewardItem emoji='💰' count={rewards.coins} label='金币' />
          )}
          {rewards.postcard && (
            <RewardItem emoji='📮' count={1} label='明信片！' highlight />
          )}
        </View>
        <View style={styles.rewardButtons}>
          <GameButton
            label='查看相册'
            onPress={() => navigate('album')}
            color='#503080'
            width={130}
            fontSize={8}
          />
          <GameButton
            label='返回家'
            onPress={() => navigate('home')}
            color='#205090'
            width={120}
            fontSize={8}
          />
        </View>
      </DialogBox>
    </Animated.View>
  );
}

function RewardItem({ emoji, count, label, highlight }) {
  return (
    <View style={[styles.rewardItem, highlight && styles.rewardHighlight]}>
      <Text style={styles.rewardEmoji}>{emoji}</Text>
      <GBAText size={7} center>{count > 1 ? `×${count}` : ''}</GBAText>
      <GBAText size={6} center color='#606060'>{label}</GBAText>
    </View>
  );
}

// ── Scenery components ────────────────────────────────────────────────────────

function LocationScenery({ locationId, screenW }) {
  switch (locationId) {
    case 'viridian_forest':
      return <ForestScenery screenW={screenW} />;
    case 'cerulean_cape':
      return <OceanScenery screenW={screenW} />;
    case 'mt_moon':
      return <CaveScenery screenW={screenW} />;
    default:
      return <ForestScenery screenW={screenW} />;
  }
}

function ForestScenery({ screenW }) {
  const trees = [20, 80, 150, 230, 300, 360];
  return (
    <G>
      {/* Clouds */}
      <Rect x={30} y={20} width={50} height={16} fill='#f8f8f8' rx={8} />
      <Rect x={42} y={12} width={32} height={18} fill='#f8f8f8' rx={8} />
      <Rect x={180} y={30} width={40} height={12} fill='#f8f8f8' rx={6} />
      {/* Trees */}
      {trees.map((x, i) => (
        <G key={i} x={x} y={80}>
          <Rect x={8} y={40} width={8} height={30} fill='#604018' />
          <Rect x={0} y={10} width={24} height={40} fill='#389820' rx={4} />
          <Rect x={4} y={0} width={16} height={30} fill='#58c038' rx={4} />
        </G>
      ))}
    </G>
  );
}

function OceanScenery({ screenW }) {
  return (
    <G>
      {/* Sun */}
      <Circle cx={screenW - 50} cy={40} r={24} fill='#f8d800' />
      {/* Horizon shimmer */}
      <Rect x={0} y={158} width={screenW} height={4} fill='#78b8f8' opacity={0.6} />
      {/* Waves */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300].map((x, i) => (
        <Rect key={i} x={x} y={172 + (i % 2) * 4} width={25} height={6} fill='#5898f8' rx={3} />
      ))}
      {/* Lighthouse */}
      <Rect x={40} y={90} width={20} height={70} fill='#f8f8f8' />
      <Rect x={38} y={80} width={24} height={16} fill='#e83028' />
      <Rect x={44} y={74} width={12} height={10} fill='#f8e828' />
    </G>
  );
}

function CaveScenery({ screenW }) {
  return (
    <G>
      {/* Cave darkness overlay */}
      <Rect x={0} y={0} width={screenW} height={160} fill='rgba(0,0,20,0.6)' />
      {/* Stalactites */}
      {[30, 80, 140, 200, 260, 310].map((x, i) => (
        <G key={i}>
          <Rect x={x} y={0} width={12} height={30 + (i % 3) * 15} fill='#404060' />
        </G>
      ))}
      {/* Crystal glows */}
      <Circle cx={60} cy={120} r={8} fill='#80f8a0' opacity={0.7} />
      <Circle cx={160} cy={100} r={6} fill='#a060f8' opacity={0.6} />
      <Circle cx={280} cy={110} r={10} fill='#80f8a0' opacity={0.5} />
      {/* Moon */}
      <Circle cx={screenW - 60} cy={30} r={18} fill='#f8f8d0' />
      <Circle cx={screenW - 52} cy={26} r={12} fill='#181828' />
      {/* Stars */}
      {[[40, 20], [100, 40], [170, 15], [240, 35], [320, 22]].map(([sx, sy], i) => (
        <Rect key={i} x={sx} y={sy} width={2} height={2} fill='#f8f8f8' />
      ))}
    </G>
  );
}

// ── Reward generation ─────────────────────────────────────────────────────────

function generateRewards(location) {
  if (!location) return { berries: {}, coins: 0, postcard: false, message: '旅途愉快！' };

  const r = location.rewards;
  const randBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const berries = {};
  for (const [berry, range] of Object.entries(r.berries)) {
    const count = randBetween(range[0], range[1]);
    if (count > 0) berries[berry] = count;
  }

  const coins = randBetween(r.coins[0], r.coins[1]);
  const postcard = Math.random() < r.postcardChance;

  const msgs = POSTCARD_MESSAGES[location.postcard] || ['旅途愉快！'];
  const message = msgs[Math.floor(Math.random() * msgs.length)];

  return { berries, coins, postcard, message, locationId: location.id };
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  walkerWrapper: {
    position: 'absolute',
    top: 155,
  },
  statusBox: {
    margin: 12,
    marginTop: 16,
  },
  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  progressBg: {
    height: 10,
    backgroundColor: '#d0d8e0',
    borderRadius: 5,
    marginTop: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#a0a8b0',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#f8d030',
    borderRadius: 5,
  },
  noJourneyBox: {
    margin: 20,
    marginTop: 80,
  },
  backBtn: {
    alignItems: 'center',
    marginTop: 20,
  },
  rewardWrapper: {
    margin: 12,
    marginTop: 16,
  },
  rewardItems: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 10,
  },
  rewardItem: {
    alignItems: 'center',
    backgroundColor: '#e8f0f8',
    borderRadius: 6,
    padding: 8,
    minWidth: 60,
    borderWidth: 2,
    borderColor: '#b0c0d8',
  },
  rewardHighlight: {
    backgroundColor: '#f8f0b0',
    borderColor: '#c8a000',
  },
  rewardEmoji: {
    fontSize: 24,
  },
  rewardButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
  },
});
