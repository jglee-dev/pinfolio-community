'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { type LoginPayload, loginWithEmail } from '../api/login';

export const authKeys = {
  session: ['auth', 'session'] as const,
};

export function useLoginMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: LoginPayload) => loginWithEmail(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: authKeys.session });
    },
  });
}
