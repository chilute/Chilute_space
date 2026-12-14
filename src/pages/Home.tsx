import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/Layout";
import Feed from "@/components/Feed";
import { essaysApi, notesApi } from "@/lib/api";

const PAGE_SIZE = 4;

const Home = () => {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const { data: essays } = useQuery({
    queryKey: ["essays", "published"],
    queryFn: essaysApi.listPublished,
  });
  const { data: notes } = useQuery({
    queryKey: ["notes", "published"],
    queryFn: notesApi.listPublished,
  });

  const total = (essays?.length ?? 0) + (notes?.length ?? 0);
  const hasMore = limit < total;

  // Доош гүйлгэж сүүлд хүрэхэд дараагийн хэсгийг харуулна.
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setLimit((l) => l + PAGE_SIZE);
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, limit]);

  return (
    <Layout>
      <div className="fade-in">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-light mb-6 text-balance">
            Чөлөөт тэмдэглэл
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Дасал болсон шуугианаас алсрахыг хүссэн орон зай.
          </p>
        </div>

        <div className="space-y-12">
          <h2 className="text-2xl font-light text-muted-foreground">Сүүлийн бичвэрүүд</h2>

          <Feed essays={essays} notes={notes} limit={limit} pageSize={PAGE_SIZE} trackViews />

          {hasMore && <div ref={sentinelRef} aria-hidden className="h-px" />}
        </div>
      </div>
    </Layout>
  );
};

export default Home;
