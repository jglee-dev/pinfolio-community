import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { buttonClass } from '@/components/ui/Button';
import GoogleIcon from '@/components/icons/Google';

type LoginCardProps = {
  hasError: boolean;
};
export default function LoginCard({ hasError }: LoginCardProps) {
  const t = useTranslations('Login');
  const locale = useLocale();

  return (
    <div className="space-y-5">
      {hasError && (
        <p
          role="alert"
          className="rounded-lg border border-status-error/30 bg-status-error-bg px-3.5 py-2.5 text-xs font-medium text-status-error"
        >
          {t('errors.providerFailed')}
        </p>
      )}

      {/* API 경로라 Link가 아닌 a를 쓴다 (locale prefix와 prefetch 방지) */}
      <a href={`/api/auth/google?locale=${locale}`} className={buttonClass('secondary', 'w-full')}>
        <GoogleIcon />
        {t('providers.google')}
      </a>

      <p className="text-center text-[11px] leading-relaxed text-text-muted">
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
  );
}
