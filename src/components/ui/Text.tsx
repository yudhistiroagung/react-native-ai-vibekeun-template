import { Text as TamaguiText, styled } from 'tamagui';

export const Text = styled(TamaguiText, {
  name: 'Text',
  color: '$color',
  fontSize: 16,
  
  variants: {
    heading: {
      true: {
        fontWeight: 'bold',
        fontSize: 24,
      },
    },
    subheading: {
      true: {
        fontWeight: '600',
        fontSize: 20,
      },
    },
    caption: {
      true: {
        fontSize: 12,
        color: '$gray11',
      },
    },
  } as const,
});
