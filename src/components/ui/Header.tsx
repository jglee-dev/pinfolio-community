'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { SERVICE_NAME } from '@/const/common';
import { Button, buttonClass } from './Button';
import LocaleSwitch from './LocaleSwitch';

const NAV_ITEMS = [{ key: 'about', href: '/about' }] as const;

type HeaderProps = {
  member: { nickname: string | null } | null;
};
export default function Header({ member }: HeaderProps) {
  const t = useTranslations('Header');
  const locale = useLocale();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-subtle bg-bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Logo + Desktop Nav */}
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-bold tracking-tight text-brand-primary"
            onClick={() => setMobileOpen(false)}
          >
            {/* <BrandMark /> */}
            <span>{SERVICE_NAME}</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
            {NAV_ITEMS.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                className={`text-sm font-medium transition ${pathname === href ? 'text-brand-primary font-semibold' : 'text-text-primary hover:text-brand-primary'}`}
              >
                {t(key)}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right: Locale Switch + Auth CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <LocaleSwitch />

          {member ? (
            <form action={`/api/auth/logout?locale=${locale}`} method="post" className="flex items-center gap-3 max-sm:hidden">
              <Link
                href="/me/profile"
                className="max-w-32 truncate text-sm font-semibold text-text-primary transition hover:text-brand-primary"
              >
                {member.nickname ?? t('setNickname')}
              </Link>
              <Button type="submit">{t('signOut')}</Button>
            </form>
          ) : (
            <Link href="/login" className={buttonClass('secondary', 'max-sm:hidden')}>
              {t('signIn')}
            </Link>
          )}

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle text-text-primary transition hover:bg-bg-canvas md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t('closeMenu') : t('openMenu')}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="border-t border-border-subtle bg-bg-surface px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-text-primary transition hover:bg-bg-canvas hover:text-brand-primary"
              >
                {t(key)}
              </Link>
            ))}
            {member ? (
              <form action={`/api/auth/logout?locale=${locale}`} method="post" className="mt-1 space-y-3">
                <Link
                  href="/me/profile"
                  className="block truncate px-2 text-sm font-semibold text-text-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  {member.nickname ?? t('setNickname')}
                </Link>
                <Button type="submit" className="w-full">
                  {t('signOut')}
                </Button>
              </form>
            ) : (
              <Link href="/login" className={buttonClass('primary', 'mt-1 w-full')} onClick={() => setMobileOpen(false)}>
                {t('signIn')}
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
