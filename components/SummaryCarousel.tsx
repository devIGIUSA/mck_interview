"use client";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SummaryCard from "@/components/SummaryCard";

export default function SummaryCarousel({
  items,
  pageSize = 4,
}: {
  items: any[];
  pageSize?: number;
}) {
  const pages = useMemo(() => {
    const chunks: any[][] = [];
    for (let i = 0; i < items.length; i += pageSize) {
      chunks.push(items.slice(i, i + pageSize));
    }
    return chunks;
  }, [items, pageSize]);

  const [page, setPage] = useState(0);
  const total = pages.length;
  const go = (dir: 1 | -1) => setPage((p) => (p + dir + total) % total);

  return (
    <div className="relative">
      {/* viewport */}
      <div className="relative overflow-hidden">
        {/* track */}
        <div
          className="flex transition-transform duration-500"
          style={{ transform: `translateX(-${page * 100}%)` }}
        >
          {pages.map((group, idx) => (
            <div
              key={idx}
              className="min-w-full grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
            >
              {group.map((s: any, i: number) => (
                <SummaryCard key={`${idx}-${i}`} item={s} />
              ))}
            </div>
          ))}
        </div>

        {/* floating arrows */}
        <button
          aria-label="Previous"
          onClick={() => go(-1)}
          className="icon-btn absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 shadow ring-1 ring-slate-200 backdrop-blur"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          aria-label="Next"
          onClick={() => go(1)}
          className="icon-btn absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 shadow ring-1 ring-slate-200 backdrop-blur"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      
    </div>
  );
}
