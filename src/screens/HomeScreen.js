import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Animated, Dimensions, Alert,
} from 'react-native';
import Svg, { Rect, G, Circle, Line, Text as SvgText } from 'react-native-svg';
import * as Haptics from 'expo-haptics';

import { GameContext } from '../../App';
import { PALETTES, PIKACHU_FRONT, POKEBALL, ORAN_BERRY, PECHA_BERRY, SITRUS_BERRY, COIN } from '../data/sprites';
import { ITEMS, LOCATIONS, PIKACHU_MOODS } from '../data/gameData';
import { PixelArt, PixelArtGroup } from '../components/PixelArt';
import { GameButton, DialogBox, GBAText } from '../components/GameButton';

const { width: SCREEN_W } = Dimensions.get('window');
const CANVAS_W = SCREEN_W;
const CANVAS_H = 380;
const TILE = 16; // px per tile (unscaled)
const SCALE = 2; // all tiles drawn at 2x

// ── Room background constants ────────────────────────────────────────────────
const WALL_H = 140;           // wall area height in canvas px
const FLOOR_H = CANVAS_H - WALL_H;
const WALL_COLOR = '#b8cce0';
const WALL_DARK = '#8aacc8';
const WALL_PATTERN = '#98b8d8';
const FLOOR_COLOR = '#d4b070';
const FLOOR_GRAIN = '#b89050';
const TABLE_X = CANVAS_W / 2 - 90;
const TABLE_Y = WALL_H + 20;
const TABLE_W = 180;
const TABLE_H = 80;

export default function HomeScreen({ navigate }) {
  const { state, dispatch } = useContext(GameContext);
  const pikachuBobAnim = useRef(new Animated.Value(0)).current;
  const [showJourneyModal, setShowJourneyModal] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [pikachuFrame, setPikachuFrame] = useState(0);

  // Pikachu idle bobbing animation
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pikachuBobAnim, { toValue: -4, duration: 600, useNativeDriver: true }),
        Animated.timing(pikachuBobAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);

  // Blink frame every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setPikachuFrame(f => (f + 1) % 2);
      setTimeout(() => setPikachuFrame(0), 150);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const mood = PIKACHU_MOODS[state.pikachu.mood] || PIKACHU_MOODS.happy;
  const totalPacked = Object.values(state.packed).reduce((a, b) => a + b, 0);
  const canSendOff = totalPacked > 0 && state.pikachu.isHome;

  function handlePackItem(itemId) {
    if (state.inventory[itemId] <= 0) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    dispatch({ type: 'PACK_ITEM', itemId });
  }

  function handleSendOff() {
    if (!selectedLocation) {
      Alert.alert('选择目的地', '请先选择皮卡丘要去的地方！');
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    dispatch({ type: 'START_JOURNEY', locationId: selectedLocation });
    setShowJourneyModal(false);
    navigate('journey');
  }

  const pikachuPixelSize = 5; // 16x20 * 5 = 80x100px Pikachu

  return (
    <View style={styles.container}>
      {/* ── Room Canvas ─────────────────────────────────────────────────── */}
      <View style={{ width: CANVAS_W, height: CANVAS_H }}>
        <Svg width={CANVAS_W} height={CANVAS_H}>
          {/* Wall */}
          <Rect x={0} y={0} width={CANVAS_W} height={WALL_H} fill={WALL_COLOR} />
          {/* Wall diamond pattern (every 32px) */}
          {Array.from({ length: Math.ceil(CANVAS_W / 32) + 1 }).map((_, i) =>
            Array.from({ length: Math.ceil(WALL_H / 32) + 1 }).map((__, j) => (
              <G key={`wp-${i}-${j}`} x={i * 32 + 16} y={j * 32 + 16}>
                <Rect x={-3} y={0} width={6} height={1} fill={WALL_PATTERN} />
                <Rect x={0} y={-3} width={1} height={6} fill={WALL_PATTERN} />
              </G>
            ))
          )}
          {/* Wall-floor divider */}
          <Rect x={0} y={WALL_H - 8} width={CANVAS_W} height={8} fill={WALL_DARK} />
          <Rect x={0} y={WALL_H - 4} width={CANVAS_W} height={4} fill='#704818' />

          {/* Floor */}
          <Rect x={0} y={WALL_H} width={CANVAS_W} height={FLOOR_H} fill={FLOOR_COLOR} />
          {/* Floor horizontal grain lines */}
          {Array.from({ length: Math.ceil(FLOOR_H / 24) }).map((_, i) => (
            <Rect key={`fg-${i}`} x={0} y={WALL_H + i * 24 + 23} width={CANVAS_W} height={1} fill={FLOOR_GRAIN} />
          ))}

          {/* Window */}
          <WindowScene x={CANVAS_W / 2 - 52} y={8} />

          {/* Table shadow */}
          <Rect x={TABLE_X + 6} y={TABLE_Y + TABLE_H + 2} width={TABLE_W} height={6} fill='rgba(0,0,0,0.2)' rx={3} />
          {/* Table legs */}
          <Rect x={TABLE_X + 8} y={TABLE_Y + TABLE_H - 10} width={12} height={30} fill='#582810' />
          <Rect x={TABLE_X + TABLE_W - 20} y={TABLE_Y + TABLE_H - 10} width={12} height={30} fill='#582810' />
          {/* Table surface */}
          <Rect x={TABLE_X} y={TABLE_Y} width={TABLE_W} height={TABLE_H} fill='#784020' rx={4} />
          <Rect x={TABLE_X + 4} y={TABLE_Y + 4} width={TABLE_W - 8} height={TABLE_H - 16} fill='#a05028' rx={2} />
          {/* Table shine */}
          <Rect x={TABLE_X + 8} y={TABLE_Y + 6} width={TABLE_W - 60} height={3} fill='rgba(255,255,220,0.3)' rx={1} />

          {/* Items on table */}
          <TableItems packed={state.packed} inventory={state.inventory} />

          {/* Bookshelf on left wall */}
          <Bookshelf x={10} y={WALL_H - 4} />

          {/* Rug on floor */}
          <Rect x={TABLE_X - 30} y={WALL_H + 8} width={TABLE_W + 60} height={12} fill='#8080c0' opacity={0.4} rx={2} />
        </Svg>

        {/* Pikachu sprite (Animated.View for bobbing) */}
        <Animated.View
          style={[
            styles.pikachuWrapper,
            {
              left: CANVAS_W / 2 - 40,
              top: TABLE_Y - 60,
              transform: [{ translateY: pikachuBobAnim }],
            },
          ]}
        >
          <PixelArtWithBlink
            baseArt={PIKACHU_FRONT}
            palette={PALETTES.pikachu}
            pixelSize={pikachuPixelSize}
            blink={pikachuFrame === 1}
          />
          {/* Mood bubble */}
          <View style={styles.moodBubble}>
            <Text style={styles.moodEmoji}>{mood.emoji}</Text>
          </View>
        </Animated.View>
      </View>

      {/* ── Status & Dialog ──────────────────────────────────────────────── */}
      <DialogBox style={styles.statusBox}>
        <GBAText size={9} center>
          {mood.text}
        </GBAText>
        <GBAText size={7} color='#606060' center style={{ marginTop: 4 }}>
          旅行次数: {state.pikachu.totalJourneys}  |  金币: {state.coins}G
        </GBAText>
      </DialogBox>

      {/* ── Inventory ────────────────────────────────────────────────────── */}
      <View style={styles.inventoryRow}>
        {Object.entries(ITEMS).map(([id, item]) => (
          <TouchableOpacity
            key={id}
            style={styles.itemSlot}
            onPress={() => handlePackItem(id)}
          >
            <Text style={styles.itemEmoji}>{item.emoji}</Text>
            <GBAText size={8} center color='#f8f8f8'>
              {state.inventory[id]}
            </GBAText>
            {state.packed[id] > 0 && (
              <View style={styles.packedBadge}>
                <Text style={styles.packedText}>+{state.packed[id]}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
        <View style={styles.coinSlot}>
          <Text style={styles.itemEmoji}>💰</Text>
          <GBAText size={8} center color='#f8d030'>
            {state.coins}G
          </GBAText>
        </View>
      </View>

      {/* ── Action Buttons ───────────────────────────────────────────────── */}
      <View style={styles.buttonRow}>
        <GameButton
          label={totalPacked > 0 ? `出发！(${totalPacked})` : '准备行囊'}
          onPress={() => setShowJourneyModal(true)}
          color={canSendOff ? '#205090' : '#383858'}
          width={160}
          fontSize={9}
        />
        <GameButton
          label='相册'
          onPress={() => navigate('album')}
          color='#503080'
          width={120}
          fontSize={9}
        />
      </View>
      <GBAText size={7} color='#a0a0b8' center style={{ marginTop: 4, marginBottom: 8 }}>
        点击背包物品 → 放入行囊 → 选目的地 → 出发！
      </GBAText>

      {/* ── Journey Selection Modal ──────────────────────────────────────── */}
      {showJourneyModal && (
        <View style={styles.modalOverlay}>
          <DialogBox style={styles.modal}>
            <GBAText size={10} center color='#003878'>
              选择目的地
            </GBAText>
            <GBAText size={7} color='#606060' center style={{ marginVertical: 6 }}>
              行囊: {totalPacked}个物品
            </GBAText>
            {LOCATIONS.map(loc => (
              <TouchableOpacity
                key={loc.id}
                style={[
                  styles.locationRow,
                  selectedLocation === loc.id && styles.locationSelected,
                ]}
                onPress={() => {
                  setSelectedLocation(loc.id);
                  Haptics.selectionAsync();
                }}
              >
                <Text style={styles.locationEmoji}>{loc.emoji}</Text>
                <View style={styles.locationInfo}>
                  <GBAText size={8} color='#181818'>{loc.nameZH}</GBAText>
                  <GBAText size={6} color='#606060'>{loc.durationLabel}</GBAText>
                </View>
                {selectedLocation === loc.id && (
                  <Text style={styles.checkMark}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
            <View style={styles.modalButtons}>
              <GameButton
                label='取消'
                onPress={() => setShowJourneyModal(false)}
                color='#803030'
                width={100}
                fontSize={9}
              />
              <GameButton
                label={selectedLocation ? '出发！' : '请选择'}
                onPress={handleSendOff}
                disabled={!selectedLocation || totalPacked === 0}
                color='#205090'
                width={120}
                fontSize={9}
              />
            </View>
          </DialogBox>
        </View>
      )}
    </View>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function PixelArtWithBlink({ baseArt, palette, pixelSize, blink }) {
  const art = blink
    ? baseArt.map((row, i) => {
        // Row 7 has eye whites — replace W with y to make eyes closed
        if (i === 7) return row.replace(/W/g, 'y');
        return row;
      })
    : baseArt;
  return <PixelArt art={art} palette={palette} pixelSize={pixelSize} />;
}

function WindowScene({ x, y }) {
  const W = 104, H = 90;
  return (
    <G x={x} y={y}>
      {/* Window frame outer */}
      <Rect x={0} y={0} width={W} height={H} fill='#604018' rx={2} />
      {/* Sky */}
      <Rect x={4} y={4} width={W - 8} height={H - 8} fill='#78c8f8' />
      {/* Clouds */}
      <Rect x={10} y={10} width={20} height={8} fill='#f8f8f8' rx={4} />
      <Rect x={16} y={6} width={14} height={10} fill='#f8f8f8' rx={4} />
      <Rect x={55} y={15} width={16} height={6} fill='#f8f8f8' rx={3} />
      {/* Trees / grass at bottom */}
      <Rect x={4} y={H - 28} width={W - 8} height={24} fill='#58c838' />
      <Rect x={4} y={H - 34} width={20} height={16} fill='#389820' rx={3} />
      <Rect x={28} y={H - 40} width={24} height={22} fill='#58c838' rx={3} />
      <Rect x={56} y={H - 36} width={20} height={18} fill='#389820' rx={3} />
      <Rect x={76} y={H - 30} width={18} height={14} fill='#58c838' rx={3} />
      {/* Window cross bar */}
      <Rect x={4} y={H / 2 - 2} width={W - 8} height={3} fill='#604018' />
      <Rect x={W / 2 - 2} y={4} width={3} height={H - 8} fill='#604018' />
      {/* Sun */}
      <Circle cx={W - 20} cy={16} r={8} fill='#f8e000' />
    </G>
  );
}

function Bookshelf({ x, y }) {
  return (
    <G x={x} y={y}>
      {/* Back */}
      <Rect x={0} y={-60} width={48} height={64} fill='#582810' />
      {/* Shelves */}
      <Rect x={0} y={-60} width={48} height={4} fill='#784020' />
      <Rect x={0} y={-38} width={48} height={4} fill='#784020' />
      <Rect x={0} y={-16} width={48} height={4} fill='#784020' />
      {/* Books top shelf */}
      <Rect x={2} y={-56} width={8} height={14} fill='#e83028' />
      <Rect x={11} y={-58} width={6} height={16} fill='#2848e8' />
      <Rect x={18} y={-55} width={7} height={13} fill='#28a828' />
      <Rect x={26} y={-57} width={9} height={15} fill='#e8a028' />
      <Rect x={36} y={-54} width={8} height={12} fill='#a828e8' />
      {/* Books middle shelf */}
      <Rect x={2} y={-34} width={10} height={14} fill='#48a8e8' />
      <Rect x={13} y={-36} width={7} height={16} fill='#e84888' />
      <Rect x={21} y={-33} width={9} height={13} fill='#88c828' />
      <Rect x={31} y={-35} width={8} height={15} fill='#f8d028' />
      {/* Potted plant bottom shelf */}
      <Rect x={6} y={-12} width={12} height={10} fill='#784028' />
      <Circle cx={12} cy={-15} r={7} fill='#48a028' />
      <Circle cx={8} cy={-20} r={5} fill='#58c038' />
      <Circle cx={17} cy={-18} r={5} fill='#48b028' />
    </G>
  );
}

function TableItems({ packed, inventory }) {
  const items = [];
  let xOff = TABLE_X + 20;

  if (packed.oran > 0 || inventory.oran > 0) {
    items.push({ emoji: '🫐', x: xOff, count: `×${packed.oran}` });
    xOff += 44;
  }
  if (packed.pecha > 0 || inventory.pecha > 0) {
    items.push({ emoji: '🍑', x: xOff, count: `×${packed.pecha}` });
    xOff += 44;
  }
  if (packed.sitrus > 0 || inventory.sitrus > 0) {
    items.push({ emoji: '🍊', x: xOff, count: `×${packed.sitrus}` });
  }

  return (
    <G>
      {items.map((item, i) => (
        <SvgText
          key={i}
          x={item.x}
          y={TABLE_Y + TABLE_H - 20}
          fontSize={20}
          textAnchor='middle'
        >
          {item.emoji}
        </SvgText>
      ))}
      {/* Pokeball decoration on table */}
      <G x={TABLE_X + TABLE_W - 30} y={TABLE_Y + 10}>
        <Rect x={0} y={0} width={20} height={20} fill='#e82828' rx={10} />
        <Rect x={0} y={9} width={20} height={4} fill='#f8f8f8' />
        <Rect x={0} y={9} width={20} height={2} fill='#181818' />
        <Circle cx={10} cy={11} r={3} fill='#181818' />
        <Circle cx={10} cy={11} r={2} fill='#f8f8f8' />
      </G>
    </G>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  pikachuWrapper: {
    position: 'absolute',
  },
  moodBubble: {
    position: 'absolute',
    top: -16,
    right: -8,
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
    padding: 2,
    borderWidth: 1,
    borderColor: '#003878',
  },
  moodEmoji: {
    fontSize: 12,
  },
  statusBox: {
    marginHorizontal: 12,
    marginTop: 6,
  },
  inventoryRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    gap: 8,
  },
  itemSlot: {
    alignItems: 'center',
    backgroundColor: '#2d2d4e',
    borderRadius: 4,
    padding: 8,
    borderWidth: 2,
    borderColor: '#4a4a6a',
    position: 'relative',
    minWidth: 52,
  },
  itemEmoji: {
    fontSize: 22,
  },
  packedBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#f8d030',
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  packedText: {
    fontSize: 8,
    color: '#181818',
    fontFamily: 'PressStart2P_400Regular',
  },
  coinSlot: {
    alignItems: 'center',
    backgroundColor: '#2d2d4e',
    borderRadius: 4,
    padding: 8,
    borderWidth: 2,
    borderColor: '#4a4a6a',
    minWidth: 52,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 10,
  },
  modalOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  modal: {
    width: 300,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    marginVertical: 3,
    backgroundColor: '#e8f0f8',
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#c0cce0',
  },
  locationSelected: {
    borderColor: '#2868f8',
    backgroundColor: '#c8d8f8',
  },
  locationEmoji: {
    fontSize: 24,
    marginRight: 10,
  },
  locationInfo: {
    flex: 1,
  },
  checkMark: {
    fontSize: 18,
    color: '#2868f8',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
});
