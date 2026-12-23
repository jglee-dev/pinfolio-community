'use client';

import AppleIcon from '@/components/icons/Apple';
import GoogleIcon from '@/components/icons/Google';
import KakaoIcon from '@/components/icons/Kakao';
import NaverIcon from '@/components/icons/Naver';
import { useLoginMutation } from '@/features/auth/hooks/use-auth';
import { Link, useRouter } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

type Provider = 'google' | 'apple' | 'kakao' | 'naver';

const AUTH_PROVIDERS: { type: Provider; Icon: () => React.ReactNode; className: string }[] = [
  {
    type: 'google',
    Icon: GoogleIcon,
    className: 'border border-[#dadce0] bg-white text-[#1f1f1f] hover:bg-[#f8f9fa]',
  },
  {
    type: 'apple',
    Icon: AppleIcon,
    className: 'border border-black bg-black text-white hover:bg-neutral-900',
  },
  {
    type: 'kakao',
    Icon: KakaoIcon,
    className: 'border border-[#f2d800] bg-[#FEE500] text-[#191919] hover:bg-[#f5dc00]',
  },
  {
    type: 'naver',
    Icon: NaverIcon,
    className: 'border border-[#03C75A] bg-[#03C75A] text-white hover:bg-[#02b350]',
  },
];

function sanitizeRedirectPath(target?: string): string {
  if (!target || !target.startsWith('/') || target.startsWith('//')) {
    return '/feed';
  }
  return target;
}

type LoginCardProps = {
  /** 로그인 완료 후 이동할 내부 경로 (오픈 리다이렉트 방지용 검증 포함) */
  redirectTo?: string;
};

export default function LoginCard({ redirectTo }: LoginCardProps) {
  const t = useTranslations('Login');
  const router = useRouter();
  const loginMutation = useLoginMutation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // TODO::provider type 지정
  const handleLogin = (provider: string) => {};

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMessage(t('errors.invalidEmail'));
      return;
    }
    if (!password) {
      setErrorMessage(t('errors.passwordRequired'));
      return;
    }

    try {
      await loginMutation.mutateAsync({ email, password, rememberMe });
      router.replace(sanitizeRedirectPath(redirectTo));
      router.refresh();
    } catch {
      setErrorMessage(t('errors.invalidCredentials'));
    }
  };

  return (
    <div className="space-y-5">
      {/* Email Login Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <div>
          <label htmlFor="login-email" className="block text-xs font-semibold text-text-secondary">
            {t('form.emailLabel')}
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value.trim())}
            placeholder={t('form.emailPlaceholder')}
            disabled={false}
            className="mt-1.5 h-11 w-full rounded-input border border-border-subtle bg-bg-surface px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-primary focus:outline-none disabled:opacity-60"
          />
        </div>

        <div>
          <label htmlFor="login-password" className="block text-xs font-semibold text-text-secondary">
            {t('form.passwordLabel')}
          </label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t('form.passwordPlaceholder')}
            disabled={false}
            className="mt-1.5 h-11 w-full rounded-input border border-border-subtle bg-bg-surface px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-primary focus:outline-none disabled:opacity-60"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <label className="flex cursor-pointer items-center gap-2 text-text-muted select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={false}
              className="h-4 w-4 rounded border-border-subtle accent-brand-primary"
            />
            <span>{t('form.rememberMe')}</span>
          </label>

          <div className="flex items-center gap-2 text-text-muted">
            <Link href="/find-id" className="hover:text-brand-primary">
              {t('form.findId')}
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/find-password" className="hover:text-brand-primary">
              {t('form.findPassword')}
            </Link>
          </div>
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="rounded-lg border border-accent-coral/30 bg-accent-coral-soft px-3.5 py-2.5 text-xs font-medium text-accent-coral-text"
          >
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={false}
          className="flex h-11 w-full items-center justify-center rounded-button bg-brand-primary px-4 text-sm font-semibold text-text-inverse transition hover:bg-brand-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {/* {isSubmitting ? t('form.signingIn') : t('form.signIn')} */}
          {t('form.signIn')}
        </button>
      </form>

      {/* Divider */}
      <div className="relative flex items-center py-0.5">
        <div className="flex-1 border-t border-border-subtle" />
        <span className="px-3 text-xs text-text-muted">{t('divider')}</span>
        <div className="flex-1 border-t border-border-subtle" />
      </div>

      {/* 2x2 Social Login */}
      <div className="grip grid-cols-2 gap-2.5">
        {AUTH_PROVIDERS.map(({ type, Icon, className }) => (
          <button
            key={type}
            type="button"
            className={`flex h-11 w-full items-center justify-center gap-2 rounded-lg px-3 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 sm:text-[13px] ${className}`}
            disabled={false}
            onClick={() => handleLogin(type)}
          >
            <Icon />
            <span className="truncate">{t(`providers.${type}`)}</span>
          </button>
        ))}
      </div>

      {/* SignUp & Terms */}
      <div className="space-y-2.5 pt-1 text-center">
        <p className="text-xs text-text-muted">
          {t('footer.noAccount')}{' '}
          <Link href="/signup" className="font-semibold text-brand-primary underline-offset-2 hover:underline">
            {t('footer.signUp')}
          </Link>
        </p>

        <p className="text-[11px] leading-relaxed text-text-muted">
          {t('footer.legalPrefix')}{' '}
          <Link href="/terms" className="underline hover:text-brand-primary">
            {t('footer.terms')}
          </Link>{' '}
          {t('footer.and')}{' '}
          <Link href="/privacy" className="underline hover:text-brand-primary">
            {t('footer.privacy')}
          </Link>
          {t('footer.legalSuffix')}
        </p>
      </div>
    </div>
  );
}
