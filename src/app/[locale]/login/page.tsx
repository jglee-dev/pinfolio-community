import { getTranslations } from 'next-intl/server';
import { SERVICE_NAME } from '@/const/common';
import LoginCard from './_components/LoginCard';

export default async function LoginPage({ searchParams }: PageProps<'/[locale]/login'>) {
  const t = await getTranslations('Login');
  const { error } = await searchParams;

  return (
    <section className="flex min-h-[calc(100dvh-8rem)] items-center justify-center bg-bg-canvas px-4 py-12">
      <div className="w-full max-w-md rounded-card border border-border-subtle bg-bg-surface p-7 shadow-card sm:p-9">
        <div className="text-center">
          <span className="inline-flex rounded-full bg-brand-mint-surface px-3 py-1 text-[11px] font-bold tracking-wider text-brand-primary uppercase">
            {SERVICE_NAME}
          </span>
          <h1 className="mt-3.5 text-2xl font-bold text-text-primary">{t('title')}</h1>
          <p className="mt-1.5 text-sm text-text-muted">{t('description')}</p>
        </div>
        <div className="mt-6">
          <LoginCard hasError={Boolean(error)} />
        </div>
      </div>
    </section>
  );
}
