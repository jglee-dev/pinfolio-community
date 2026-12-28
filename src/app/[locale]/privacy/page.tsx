import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import LegalDocument from '@/components/ui/LegalDocument';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Privacy');
  return { title: t('title') };
}

export default function PrivacyPage() {
  return <LegalDocument namespace="Privacy" />;
}
