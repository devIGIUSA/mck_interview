"use client";
import { Database, Maximize2, MoreHorizontal } from "lucide-react";
import StackedBar from "@/components/charts/StackedBar";

export default function DetailCard({
  card,
  onMaximize,
}: {
  card: any;
  onMaximize?: (key: string) => void;
}) {
  return (
    <div className="card p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="rounded-xl border border-slate-200 p-1.5"><Database className="h-4 w-4" /></div>
          <div className="font-medium text-slate-800">{card.title}</div>
        </div>
        <div className="flex items-center gap-1 text-slate-400">
          <button
            className="rounded-md p-1 hover:bg-slate-50"
            onClick={() => onMaximize?.(card.key)}
            aria-label="Maximize"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
          <button className="rounded-md p-1 hover:bg-slate-50"><MoreHorizontal className="h-4 w-4" /></button>
        </div>
      </div>

      <div className="text-[11px] text-slate-500">{card.headerNote}</div>

      <div className="mt-3 grid grid-cols-3 gap-4">
        {card.metrics.map((m: any, i: number) => (
          <div key={i}>
            <div className="text-[11px] text-slate-500">{m.label}</div>
            <div className="mt-1 text-sm font-semibold text-slate-900">{m.value}</div>
          </div>
        ))}
      </div>

      <div className="mt-2">
        <StackedBar data={card.chart.data} />
        <div className="mt-2 flex items-center gap-6 px-2 text-xs text-slate-600">
          <div className="flex items-center gap-2"><span className="inline-block h-2 w-6 rounded-sm bg-[#84c1ff]" />Consumables</div>
          <div className="flex items-center gap-2"><span className="inline-block h-2 w-6 rounded-sm bg-[#0f172a]" />Non-consumables</div>
          <div className="ml-auto text-slate-400">Spend, (USD)</div>
        </div>
      </div>
    </div>
  );
}
