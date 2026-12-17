'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { SERVICE_NAME } from '@/const/common';
import LocaleSwitch from './LocaleSwitch';

const NAV_ITEMS = [{ key: 'about', href: '/about' }] as const;

export default function Header() {
  const t = useTranslations('Header');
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
                className={`text-sm font-medium transition ${pathname === href ? 'text-brand-primary font-semibold' : 'text-text-secondary hover:text-brand-primary'}`}
              >
                {t(key)}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right: Locale Switch + Auth CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <LocaleSwitch />

          <Link
            href="/login"
            className="hidden h-9 items-center justify-center rounded-button border border-border-strong bg-bg-surface px-4 text-sm font-semibold text-text-secondary transition hover:border-border-focus hover:text-brand-primary sm:inline-flex"
          >
            {t('signIn')}
          </Link>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle text-text-secondary transition hover:bg-bg-surface-muted md:hidden"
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
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-text-secondary transition hover:bg-bg-surface-muted hover:text-brand-primary"
              >
                {t(key)}
              </Link>
            ))}
            <Link
              href="/login"
              className="mt-1 inline-flex h-10 w-full items-center justify-center rounded-button bg-brand-primary text-sm font-semibold text-text-inverse transition hover:bg-brand-primary-hover"
              onClick={() => setMobileOpen(false)}
            >
              {t('signIn')}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
