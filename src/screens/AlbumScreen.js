import React, { useContext, useRef, useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Animated, Dimensions,
} from 'react-native';
import Svg, { Rect, G, Circle } from 'react-native-svg';

import { GameContext } from '../../App';
import {
  PALETTES, POSTCARD_FOREST, POSTCARD_OCEAN, POSTCARD_CAVE, PIKACHU_FRONT,
} from '../data/sprites';
import { LOCATIONS } from '../data/gameData';
import { PixelArt } from '../components/PixelArt';
import { GameButton, DialogBox, GBAText } from '../components/GameButton';

const { width: SCREEN_W } = Dimensions.get('window');
const CARD_W = SCREEN_W - 48;
const CARD_H = 200;

const POSTCARD_ART = {
  forest: { art: POSTCARD_FOREST, palette: PALETTES.postcard_forest },
  ocean: { art: POSTCARD_OCEAN, palette: PALETTES.postcard_ocean },
  cave: { art: POSTCARD_CAVE, palette: PALETTES.postcard_cave },
};

export default function AlbumScreen({ navigate }) {
  const { state } = useContext(GameContext);
  const [selected, setSelected] = useState(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  const postcards = state.postcards || [];

  function openCard(card) {
    setSelected(card);
  }

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {/* Header */}
      <View style={styles.header}>
        <GBAText size={12} color='#f8d030' center>
          皮卡丘的相册
        </GBAText>
        <GBAText size={8} color='#a0a0b8' center style={{ marginTop: 4 }}>
          {postcards.length} 张明信片
        </GBAText>
      </View>

      {postcards.length === 0 ? (
        <EmptyAlbum />
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {postcards.map((card, i) => (
            <PostcardThumbnail
              key={`${card.locationId}-${i}`}
              card={card}
              index={i}
              onPress={() => openCard(card)}
            />
          ))}
        </ScrollView>
      )}

      <View style={styles.footer}>
        <GameButton
          label='返回家'
          onPress={() => navigate('home')}
          color='#205090'
          width={140}
          fontSize={9}
        />
        {state.journey && (
          <GameButton
            label='查看旅行'
            onPress={() => navigate('journey')}
            color='#384820'
            width={140}
            fontSize={9}
          />
        )}
      </View>

      {/* Full postcard modal */}
      {selected && (
        <PostcardModal card={selected} onClose={() => setSelected(null)} />
      )}
    </Animated.View>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function PostcardThumbnail({ card, index, onPress }) {
  const slideAnim = useRef(new Animated.Value(60)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const location = LOCATIONS.find(l => l.id === card.locationId);
  const artData = POSTCARD_ART[card.postcard] || POSTCARD_ART.forest;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        delay: index * 80,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 300,
        delay: index * 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.cardWrapper,
        { transform: [{ translateY: slideAnim }], opacity: opacityAnim },
      ]}
    >
      <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
        <View style={styles.card}>
          {/* Postcard art preview */}
          <View style={styles.artPreview}>
            <PixelArt
              art={artData.art}
              palette={artData.palette}
              pixelSize={2}
            />
          </View>
          {/* Postcard info */}
          <View style={styles.cardInfo}>
            <GBAText size={8} color='#003878'>
              {location?.emoji} {location?.nameZH || card.locationId}
            </GBAText>
            <GBAText size={6} color='#606060' style={{ marginTop: 4 }}>
              {card.message ? card.message.substring(0, 30) + '...' : '来自旅途的问候'}
            </GBAText>
            <View style={styles.stampRow}>
              <Text style={styles.stamp}>📮</Text>
              <GBAText size={6} color='#909090'>
                {card.date || '旅途中'}
              </GBAText>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

function PostcardModal({ card, onClose }) {
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const location = LOCATIONS.find(l => l.id === card.locationId);
  const artData = POSTCARD_ART[card.postcard] || POSTCARD_ART.forest;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, tension: 80 }),
      Animated.timing(opacityAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={styles.modalOverlay}>
      <Animated.View
        style={[styles.modalContent, { transform: [{ scale: scaleAnim }], opacity: opacityAnim }]}
      >
        {/* Postcard visual (landscape) */}
        <View style={styles.postcardFull}>
          {/* Left: scene art */}
          <View style={styles.postcardLeft}>
            <PixelArt
              art={artData.art}
              palette={artData.palette}
              pixelSize={3}
            />
          </View>
          {/* Right: message side */}
          <View style={styles.postcardRight}>
            <View style={styles.postcardLines}>
              {[0, 1, 2, 3, 4, 5].map(i => (
                <View key={i} style={styles.postcardLine} />
              ))}
            </View>
            <View style={styles.stampBox}>
              <Text style={{ fontSize: 20 }}>⚡</Text>
            </View>
            <Text style={styles.postcardMsg}>{card.message}</Text>
            <Text style={styles.postcardFrom}>皮卡丘 {location?.emoji}</Text>
          </View>
        </View>
        {/* Location label */}
        <View style={styles.locationLabel}>
          <GBAText size={9} color='#f8f8f8' center>
            {location?.emoji} {location?.nameZH}
          </GBAText>
        </View>
        {/* Pikachu small sprite */}
        <View style={styles.pikachuSmall}>
          <PixelArt
            art={PIKACHU_FRONT}
            palette={PALETTES.pikachu}
            pixelSize={3}
          />
        </View>

        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <GBAText size={9} color='#f8f8f8' center>✕ 关闭</GBAText>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

function EmptyAlbum() {
  return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyEmoji}>📮</Text>
      <GBAText size={9} center color='#a0a0b8'>
        还没有明信片...
      </GBAText>
      <GBAText size={7} center color='#707090' style={{ marginTop: 8 }}>
        送皮卡丘去旅行{'\n'}收集来自远方的回忆！
      </GBAText>
      <Svg width={120} height={60} style={{ marginTop: 16 }}>
        {/* Little decorative pixel stars */}
        {[[10, 20], [50, 10], [90, 30], [30, 45], [70, 50], [110, 15]].map(([sx, sy], i) => (
          <Rect key={i} x={sx} y={sy} width={4} height={4} fill='#4a4a6a' />
        ))}
      </Svg>
    </View>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#2d2d4e',
  },
  scrollContent: {
    padding: 16,
    gap: 16,
  },
  cardWrapper: {
    marginBottom: 4,
  },
  card: {
    backgroundColor: '#f5ecd8',
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#d4b070',
    overflow: 'hidden',
    flexDirection: 'row',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  artPreview: {
    width: 76,
    height: 80,
    overflow: 'hidden',
  },
  cardInfo: {
    flex: 1,
    padding: 10,
  },
  stampRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 6,
  },
  stamp: {
    fontSize: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    padding: 12,
    borderTopWidth: 2,
    borderTopColor: '#2d2d4e',
  },
  modalOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  modalContent: {
    width: SCREEN_W - 24,
    backgroundColor: '#f5ecd8',
    borderRadius: 6,
    borderWidth: 3,
    borderColor: '#d4b070',
    overflow: 'hidden',
    alignItems: 'center',
  },
  postcardFull: {
    flexDirection: 'row',
    width: '100%',
  },
  postcardLeft: {
    flex: 1,
    overflow: 'hidden',
    maxHeight: 140,
  },
  postcardRight: {
    flex: 1,
    padding: 8,
    borderLeftWidth: 1,
    borderLeftColor: '#d4b070',
  },
  postcardLines: {
    gap: 8,
    marginBottom: 8,
  },
  postcardLine: {
    height: 1,
    backgroundColor: '#c0a060',
  },
  stampBox: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: '#c0a060',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff8e8',
  },
  postcardMsg: {
    fontSize: 8,
    color: '#404020',
    fontFamily: 'PressStart2P_400Regular',
    lineHeight: 14,
    marginTop: 4,
  },
  postcardFrom: {
    fontSize: 7,
    color: '#806040',
    fontFamily: 'PressStart2P_400Regular',
    marginTop: 8,
    textAlign: 'right',
  },
  locationLabel: {
    backgroundColor: '#2d2d4e',
    width: '100%',
    paddingVertical: 6,
    alignItems: 'center',
  },
  pikachuSmall: {
    position: 'absolute',
    top: 90,
    right: 10,
  },
  closeBtn: {
    backgroundColor: '#503080',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 4,
    margin: 10,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
});
