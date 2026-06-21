import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';

/**
 * GBA RSE-style pixel button with sunken/raised border effect.
 */
export function GameButton({
  label,
  onPress,
  color = '#3848a0',
  textColor = '#f8f8f8',
  disabled = false,
  width = 140,
  height = 44,
  fontSize = 11,
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.75}
      style={[
        styles.outer,
        {
          width,
          height,
          opacity: disabled ? 0.4 : 1,
        },
      ]}
    >
      {/* Top/Left highlight */}
      <View style={[styles.highlight, { backgroundColor: lighten(color) }]} />
      {/* Main button body */}
      <View
        style={[
          styles.body,
          {
            backgroundColor: color,
            width: width - 4,
            height: height - 4,
          },
        ]}
      >
        <Text
          style={[styles.label, { color: textColor, fontSize }]}
          numberOfLines={1}
        >
          {label}
        </Text>
      </View>
      {/* Bottom/Right shadow */}
      <View style={[styles.shadow, { backgroundColor: darken(color) }]} />
    </TouchableOpacity>
  );
}

/**
 * Dialog/panel box in RSE style (dark blue border, white fill)
 */
export function DialogBox({ children, style }) {
  return (
    <View style={[styles.dialogOuter, style]}>
      <View style={styles.dialogInner}>{children}</View>
    </View>
  );
}

/**
 * Simple GBA-style text with pixel font
 */
export function GBAText({ children, size = 11, color = '#181818', style, center = false }) {
  return (
    <Text
      style={[
        styles.gbaText,
        { fontSize: size, color, textAlign: center ? 'center' : 'left' },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

// ── helpers ──────────────────────────────────────────────────────────────────

function lighten(hex) {
  return adjustColor(hex, 60);
}
function darken(hex) {
  return adjustColor(hex, -60);
}
function adjustColor(hex, amount) {
  const h = hex.replace('#', '');
  const r = Math.max(0, Math.min(255, parseInt(h.substring(0, 2), 16) + amount));
  const g = Math.max(0, Math.min(255, parseInt(h.substring(2, 4), 16) + amount));
  const b = Math.max(0, Math.min(255, parseInt(h.substring(4, 6), 16) + amount));
  return `rgb(${r},${g},${b})`;
}

const styles = StyleSheet.create({
  outer: {
    position: 'relative',
    borderRadius: 2,
    overflow: 'hidden',
  },
  highlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 2,
    bottom: 2,
    borderRadius: 2,
  },
  body: {
    position: 'absolute',
    top: 2,
    left: 0,
    borderRadius: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shadow: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    top: 2,
    left: 2,
    borderRadius: 2,
  },
  label: {
    fontFamily: 'PressStart2P_400Regular',
    letterSpacing: 0,
  },
  dialogOuter: {
    backgroundColor: '#003878',
    borderRadius: 4,
    padding: 3,
  },
  dialogInner: {
    backgroundColor: '#f8f8f8',
    borderRadius: 2,
    padding: 10,
  },
  gbaText: {
    fontFamily: 'PressStart2P_400Regular',
  },
});
