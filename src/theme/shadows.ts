import { Platform } from 'react-native';

export function shadow(level: 1 | 2 | 3) {
  if (Platform.OS === 'android') {
    return { elevation: level * 3 };
  }
  const opacity = level === 1 ? 0.18 : level === 2 ? 0.24 : 0.32;
  const radius = level === 1 ? 10 : level === 2 ? 14 : 18;
  const y = level === 1 ? 6 : level === 2 ? 10 : 14;
  return {
    shadowColor: '#000',
    shadowOpacity: opacity,
    shadowRadius: radius,
    shadowOffset: { width: 0, height: y },
  };
}

