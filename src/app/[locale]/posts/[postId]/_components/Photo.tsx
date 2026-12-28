import Image from 'next/image';

type PhotoProps = {
  src: string;
  alt: string;
  priority?: boolean;
};
export default function Photo({ src, alt, priority }: PhotoProps) {
  return (
    <div className="relative aspect-3/2 overflow-hidden rounded-photo bg-border-subtle">
      {/* 최적화 캐시에 남으면 공유를 취소해도 사진이 계속 열리므로 원본 주소를 그대로 쓴다 */}
      <Image src={src} alt={alt} fill unoptimized loading={priority ? 'eager' : 'lazy'} className="object-cover" />
    </div>
  );
}
