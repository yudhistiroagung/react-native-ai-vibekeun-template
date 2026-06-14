import { createTamagui } from 'tamagui';
import { config as configBase } from '@tamagui/config';
import { createAnimations } from '@tamagui/animations-react-native';

const animations = createAnimations({
  bouncy: {
    type: 'spring',
    damping: 10,
    mass: 0.9,
    stiffness: 100,
  },
  lazy: {
    type: 'spring',
    damping: 20,
    stiffness: 60,
  },
  quick: {
    type: 'spring',
    damping: 15,
    mass: 0.7,
    stiffness: 150,
  },
});

export const config = createTamagui({
  ...configBase,
  animations,
});

export type Conf = typeof configBase;
declare module 'tamagui' {
  interface TamaguiCustomConfig extends Conf {}
}

export default config;
