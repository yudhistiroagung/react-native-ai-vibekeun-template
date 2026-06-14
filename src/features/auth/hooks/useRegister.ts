import { useMutation } from '@tanstack/react-query';
import { authApi } from '../api/auth.api';
import { RegisterInput } from '../schemas/login.schema';

export const useRegister = () => {
  return useMutation({
    mutationFn: (data: RegisterInput) => authApi.register(data),
  });
};
