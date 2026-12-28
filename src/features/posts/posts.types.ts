export type PostRow = {
  position: number;
  /** 여행 며칠째인지. 실제 날짜는 공개하지 않는다 */
  dayNo: number;
  place: string;
  note?: string;
  photoUrl?: string;
};

export type Post = {
  id: string;
  /** 프로필이 비공개이거나 닉네임이 없으면 null */
  author: { id: string; nickname: string | null };
  title: string;
  city: string;
  /** 장소 하나, 하루, 여행 전체 */
  unit: 'visit' | 'day' | 'trip';
  coverUrl?: string;
  publishedAt: string;
  rows: PostRow[];
};
