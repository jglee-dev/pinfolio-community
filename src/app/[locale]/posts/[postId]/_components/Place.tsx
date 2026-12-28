import { MapPin } from 'lucide-react';
import type { PostRow } from '@/features/posts/posts.types';
import Photo from './Photo';

type PlaceProps = {
  row: PostRow;
};
export default function Place({ row }: PlaceProps) {
  return (
    <li className="rounded-card border border-border-subtle bg-bg-surface p-5">
      <p className="flex items-start gap-2 font-semibold wrap-anywhere text-text-primary">
        <MapPin className="mt-1 h-4 w-4 shrink-0 text-accent-coral" aria-hidden="true" />
        {row.place}
      </p>
      {row.photoUrl && (
        <div className="mt-4">
          <Photo src={row.photoUrl} alt={row.place} />
        </div>
      )}
      {row.note && <p className="mt-3 text-sm leading-relaxed wrap-anywhere whitespace-pre-line text-text-primary">{row.note}</p>}
    </li>
  );
}
