'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';

// #region SwitchButton
type SwitchButtonProps = {
  locale: Locale;
  active: boolean;
  onClick: (locale: Locale) => void;
};
function SwitchButton({ locale, active, onClick }: SwitchButtonProps) {
  const buttonClass = `rounded-full px-2.5 py-1 uppercase transition ${active ? 'bg-brand-mint-surface text-brand-primary font-semibold' : 'text-text-muted hover:text-text-primary'}`;
  return (
    <button type="button" aria-pressed={active} className={buttonClass} onClick={() => onClick(locale)}>
      {locale}
    </button>
  );
}
// #endregion SwitchButton

export default function LocaleSwitch() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const handleChange = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <div
      role="group"
      aria-label="Language switch"
      className="inline-flex items-center rounded-full border border-border-subtle bg-bg-surface px-1 py-0.5 text-xs font-medium"
    >
      {routing.locales.map((current) => (
        <SwitchButton key={current} locale={current} active={current === locale} onClick={handleChange} />
      ))}
    </div>
  );
}
