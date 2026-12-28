import { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { getCurrentMember } from '@/lib/supabase/server';
import { redirect } from '@/i18n/navigation';
import NicknameForm from './_components/NicknameForm';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Profile');
  return { title: t('title') };
}

export default async function ProfilePage() {
  const member = await getCurrentMember();
  if (!member) return redirect({ href: '/login', locale: await getLocale() });

  const t = await getTranslations('Profile');

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-card border border-border-subtle bg-bg-surface p-7 shadow-card sm:p-9">
        <h1 className="text-2xl font-bold text-text-primary">{t('title')}</h1>
        <p className="mt-1.5 mb-6 text-sm text-text-muted">{t('description')}</p>
        <NicknameForm nickname={member.nickname ?? ''} />
      </div>
    </main>
  );
}
