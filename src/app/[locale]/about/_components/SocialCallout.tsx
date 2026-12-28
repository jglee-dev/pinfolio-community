import { buttonClass } from '@/components/ui/Button';
import { Link } from '@/i18n/navigation';
import { getCurrentMember } from '@/lib/supabase/server';
import { getTranslations } from 'next-intl/server';

export default async function SocialCallout() {
  const member = await getCurrentMember();
  const t = await getTranslations('About');

  return (
    <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-card border border-border-subtle bg-bg-surface px-6 py-5 sm:flex-row sm:items-center sm:px-8">
      <div>
        <h2 className="text-sm font-bold text-text-primary sm:text-base">{t('socialNote.title')}</h2>
        <p className="mt-1 text-xs text-text-muted sm:text-sm">{t('socialNote.description')}</p>
      </div>
      {!member && (
        <Link href="/login" className={buttonClass('primary', 'shrink-0')}>
          {t('socialNote.cta')}
        </Link>
      )}
    </div>
  );
}
