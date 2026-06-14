import { Input as TamaguiInput, styled } from 'tamagui';

export const Input = styled(TamaguiInput, {
  name: 'Input',
  borderWidth: 1,
  borderColor: '$gray8',
  borderRadius: 8,
  paddingHorizontal: 12,
  paddingVertical: 8,
  backgroundColor: '$background',
  color: '$color',
  
  focusStyle: {
    borderColor: '$blue10',
    borderWidth: 1.5,
  },
});
