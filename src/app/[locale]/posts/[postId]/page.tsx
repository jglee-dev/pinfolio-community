import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getFormatter, getTranslations } from 'next-intl/server';
import { MapPin } from 'lucide-react';
import { getPost } from '@/features/posts/posts.api';
import Photo from './_components/Photo';
import Place from './_components/Place';

type PostDetailPageProps = PageProps<'/[locale]/posts/[postId]'>;

export async function generateMetadata({ params }: PostDetailPageProps): Promise<Metadata> {
  const { postId } = await params;
  const post = await getPost(postId);
  if (!post) return {};

  const description = post.rows.find((row) => row.note)?.note?.slice(0, 100) ?? post.city;
  const images = post.coverUrl ? [post.coverUrl] : undefined;

  return {
    title: post.title,
    description,
    openGraph: {
      type: 'article',
      title: post.title,
      description,
      images,
    },
    twitter: {
      card: images ? 'summary_large_image' : 'summary',
      title: post.title,
      description,
      images,
    },
  };
}

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const { postId } = await params;
  const post = await getPost(postId);
  if (!post) notFound();

  const t = await getTranslations('Post');
  const format = await getFormatter();
  const days = Map.groupBy(post.rows, (row) => row.dayNo);

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <article>
        {post.coverUrl ? (
          <Photo src={post.coverUrl} alt="" priority />
        ) : (
          <div className="flex aspect-3/2 items-center justify-center rounded-photo bg-brand-mint-surface px-6 text-center text-2xl font-bold text-brand-primary">
            {post.city}
          </div>
        )}

        <header className="mt-6">
          <p className="flex items-center gap-1 text-sm font-semibold text-brand-primary">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {post.city}
          </p>
          <h1 className="mt-2 text-2xl font-bold wrap-anywhere text-text-primary sm:text-3xl">{post.title}</h1>
          <p className="mt-3 text-sm text-text-muted">
            <span className="font-semibold text-text-primary">{post.author.nickname ?? t('unknownAuthor')}</span>
            {' · '}
            <time dateTime={post.publishedAt}>{format.dateTime(new Date(post.publishedAt), { dateStyle: 'long' })}</time>
          </p>
        </header>

        {[...days].map(([dayNo, rows]) => (
          <section key={dayNo} className="mt-10">
            {post.unit !== 'visit' && <h2 className="mb-4 text-lg font-bold text-text-primary">{t('day', { day: dayNo })}</h2>}
            <ol className="space-y-6">
              {rows.map((row) => (
                <Place key={row.position} row={row} />
              ))}
            </ol>
          </section>
        ))}
      </article>
    </main>
  );
}
