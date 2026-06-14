import { Card as TamaguiCard, styled } from 'tamagui';

export const Card = styled(TamaguiCard, {
  name: 'Card',
  borderRadius: 12,
  borderWidth: 1,
  borderColor: '$gray4',
  backgroundColor: '$background',
  padding: 16,
  
  variants: {
    elevated: {
      true: {
        shadowColor: '$shadowColor',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 2,
      },
    },
  } as const,
});
