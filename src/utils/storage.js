import AsyncStorage from '@react-native-async-storage/async-storage';
import { INITIAL_GAME_STATE } from '../data/gameData';

const SAVE_KEY = '@pokemon_journey_save';

export async function loadGame() {
  try {
    const json = await AsyncStorage.getItem(SAVE_KEY);
    if (!json) return { ...INITIAL_GAME_STATE };
    const saved = JSON.parse(json);
    // Merge with initial state to handle new fields added in updates
    return deepMerge(INITIAL_GAME_STATE, saved);
  } catch {
    return { ...INITIAL_GAME_STATE };
  }
}

export async function saveGame(state) {
  try {
    await AsyncStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    // Silently fail save
  }
}

export async function clearSave() {
  try {
    await AsyncStorage.removeItem(SAVE_KEY);
  } catch {}
}

function deepMerge(base, override) {
  const result = { ...base };
  for (const key of Object.keys(override)) {
    if (
      override[key] !== null &&
      typeof override[key] === 'object' &&
      !Array.isArray(override[key]) &&
      typeof base[key] === 'object' &&
      base[key] !== null
    ) {
      result[key] = deepMerge(base[key], override[key]);
    } else {
      result[key] = override[key];
    }
  }
  return result;
}
