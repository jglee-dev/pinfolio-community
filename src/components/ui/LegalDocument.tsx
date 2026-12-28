import { getTranslations } from 'next-intl/server';

type Section = { heading: string; body: string };

/** 이용약관과 개인정보처리방침이 함께 쓰는 본문. 내용은 메시지 파일의 sections에 둔다. */
export default async function LegalDocument({ namespace }: { namespace: 'Terms' | 'Privacy' }) {
  const t = await getTranslations(namespace);
  const sections = t.raw('sections') as Section[];

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
      <h1 className="text-2xl font-bold text-text-primary">{t('title')}</h1>
      {sections.map(({ heading, body }) => (
        <section key={heading} className="mt-8">
          <h2 className="text-base font-bold text-text-primary">{heading}</h2>
          <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-text-muted">{body}</p>
        </section>
      ))}
    </main>
  );
}
