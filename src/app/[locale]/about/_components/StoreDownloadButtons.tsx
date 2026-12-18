import { getTranslations } from 'next-intl/server';
import { APP_STORE_LINK, PLAY_STORE_LINK } from '@/const/common';
import AppStoreBadgeIcon from '@/components/icons/AppStoreBadge';
import PlayStoreBadgeIcon from '@/components/icons/PlayStoreBadge';

type StoreLinkProps = {
  type: 'apple' | 'google';
};
async function StoreLink({ type }: StoreLinkProps) {
  const t = await getTranslations('About');
  const href = type === 'apple' ? APP_STORE_LINK : PLAY_STORE_LINK;
  const eyebrow = type === 'apple' ? t('appStore.eyebrow') : t('playStore.eyebrow');
  const label = type === 'apple' ? t('appStore.label') : t('playStore.label');

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-12 items-center gap-3 rounded-xl bg-text-primary px-4 text-left text-text-inverse transition hover:opacity-90"
    >
      {type === 'apple' ? <AppStoreBadgeIcon /> : <PlayStoreBadgeIcon />}
      <span className="leading-tight">
        <span className="block text-[10px] text-text-inverse/75">{eyebrow}</span>
        <span className="block text-sm font-semibold">{label}</span>
      </span>
    </a>
  );
}

export default async function StoreDownloadButtons() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <StoreLink type="apple" />
      <StoreLink type="google" />
    </div>
  );
}
