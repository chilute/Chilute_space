import EssayCard from "@/components/EssayCard";
import NoteCard from "@/components/NoteCard";
import type { Essay, Note } from "@/lib/database.types";

type FeedItem =
  | { kind: "essay"; key: string; date: string; essay: Essay }
  | { kind: "note"; key: string; date: string; note: Note };

interface FeedProps {
  essays?: Essay[];
  notes?: Note[];
  limit?: number;
  // Хэсэгчлэн ачаалах үед шинэ хэсгийн анимэйшн дахин эхнээс эхлэхийн тулд.
  pageSize?: number;
  // Тэмдэглэлийн үзэлтийг тоолох эсэх. Нийтийн хуудсууд дээр л үнэн.
  trackViews?: boolean;
}

// Нүүр болон админ самбарт хэрэглэгддэг эссэ + тэмдэглэлийн нэгдсэн урсгал.
const Feed = ({ essays, notes, limit, pageSize, trackViews = false }: FeedProps) => {
  const items: FeedItem[] = [
    ...(essays ?? []).map(
      (e): FeedItem => ({
        kind: "essay",
        key: `essay-${e.id}`,
        date: e.published_at,
        essay: e,
      }),
    ),
    ...(notes ?? []).map(
      (n): FeedItem => ({
        kind: "note",
        key: `note-${n.id}`,
        date: n.published_at,
        note: n,
      }),
    ),
  ].sort((a, b) => b.date.localeCompare(a.date));

  const visible = limit ? items.slice(0, limit) : items;

  return (
    <div className="space-y-8">
      {visible.map((item, i) => {
        const index = pageSize ? i % pageSize : i;
        return item.kind === "essay" ? (
          <EssayCard key={item.key} essay={item.essay} index={index} />
        ) : (
          <NoteCard
            key={item.key}
            id={item.note.id}
            content={item.note.content}
            date={item.note.published_at}
            index={index}
            trackView={trackViews}
          />
        );
      })}
    </div>
  );
};

export default Feed;
