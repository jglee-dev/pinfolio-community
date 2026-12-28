'use client';

import { useActionState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { updateNickname, type NicknameState } from '../actions';

export default function NicknameForm({ nickname }: { nickname: string }) {
  const t = useTranslations('Profile');
  const locale = useLocale();
  const [state, formAction, isPending] = useActionState<NicknameState, FormData>(updateNickname, { status: 'idle', nickname });
  const hasError = state.status !== 'idle' && state.status !== 'saved';

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="locale" value={locale} />
      <div>
        <label htmlFor="nickname" className="text-sm font-semibold text-text-primary">
          {t('nicknameLabel')}
        </label>
        <input
          id="nickname"
          name="nickname"
          defaultValue={state.nickname}
          required
          maxLength={30}
          autoComplete="nickname"
          aria-invalid={hasError}
          aria-describedby="nickname-message"
          className="mt-1.5 min-h-11 w-full rounded-panel border border-border-strong bg-bg-surface px-3 text-sm text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary aria-invalid:border-status-error"
        />
        <p
          id="nickname-message"
          aria-live="polite"
          className={`mt-1.5 text-xs ${hasError ? 'font-medium text-status-error' : 'text-text-muted'}`}
        >
          {t(`status.${state.status}`)}
        </p>
      </div>
      <Button type="submit" variant="primary" className="w-full" disabled={isPending}>
        {isPending ? t('saving') : t('save')}
      </Button>
    </form>
  );
}
