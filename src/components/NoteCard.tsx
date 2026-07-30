import { useEffect, useRef } from "react";
import Markdown from "@/components/Markdown";
import { notesApi } from "@/lib/api";

interface NoteCardProps {
  id: string;
  content: string;
  date: string;
  index?: number;
  // Нийтийн хуудсууд дээр л үзэлтийг тоолно (админы урьдчилсан харалт тоологдохгүй).
  trackView?: boolean;
}

// Тэмдэглэлд тусдаа хуудас байхгүй тул урсгал дээр харагдсаныг үзэлт гэж тооцно.
// Бичвэртэй адил төхөөрөмж бүрт нэг л удаа.
const useCountView = (id: string, enabled: boolean) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;

    const key = `viewed-note-${id}`;
    if (localStorage.getItem(key)) return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Хурдан шурших нь үзэлт биш — 1 секунд харагдаж байвал тооцно.
          timer = window.setTimeout(() => {
            observer.disconnect();
            localStorage.setItem(key, "1");
            notesApi
              .incrementViews(id)
              .catch(() => localStorage.removeItem(key));
          }, 1000);
        } else if (timer) {
          window.clearTimeout(timer);
          timer = undefined;
        }
      },
      // Дэлгэцийн дундах хэсэгт хүрэхэд — тэмдэглэлийн урт нь хамаарахгүй.
      { rootMargin: "-15% 0px -15% 0px" },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) window.clearTimeout(timer);
    };
  }, [id, enabled]);

  return ref;
};

// Threads маягийн тэмдэглэл: нэр · огноо толгой, дараа нь агуулга + бөөрөнхий зураг.
const NoteCard = ({
  id,
  content,
  date,
  index = 0,
  trackView = false,
}: NoteCardProps) => {
  const ref = useCountView(id, trackView);

  return (
    <article
      ref={ref}
      className="fade-in border-b border-border/50 pb-8"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="mb-2 flex items-center gap-2 text-sm">
        <span className="font-medium text-foreground/90">Тэмдэглэл</span>
        <span className="text-muted-foreground">·</span>
        <time className="text-muted-foreground">{date.slice(0, 10)}</time>
      </div>
      <Markdown variant="note" className="prose-sm prose-p:my-3 prose-p:first:mt-0">
        {content}
      </Markdown>
    </article>
  );
};

export default NoteCard;
