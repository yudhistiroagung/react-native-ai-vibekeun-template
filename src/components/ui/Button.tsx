import { Button as TamaguiButton, styled } from 'tamagui';

export const Button = styled(TamaguiButton, {
  name: 'Button',
  borderRadius: 8,
  fontWeight: 'bold',
  
  variants: {
    variant: {
      primary: {
        backgroundColor: '$blue10',
        color: 'white',
      },
      secondary: {
        backgroundColor: '$gray5',
        color: '$color',
      },
      outline: {
        borderWidth: 1,
        borderColor: '$gray8',
        backgroundColor: 'transparent',
        color: '$color',
      },
    },
  } as const,
  
  defaultVariants: {
    variant: 'primary',
  },
});
