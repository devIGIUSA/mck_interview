"use client";
import { ArrowLeft } from "lucide-react";
import MarketMix from "@/components/charts/MarketMix";

export default function DetailExpanded({
  card,
  onBack,
}: {
  card: any;
  onBack: () => void;
}) {
  const k = card.expanded;

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700">
          Regional data
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Left: KPIs + supplier breakdown */}
        <div className="card p-5">
          <div className="grid grid-cols-3 divide-x divide-slate-200">
            {k.kpis.map((x: any, i: number) => (
              <div key={i} className="px-4">
                <div className="text-sm text-slate-500">{x.label}</div>
                <div className="mt-2 text-3xl font-semibold">{x.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-slate-700">
            Spend by top 10 supplier influencing your portfolio:
          </div>

          {/* segmented bar */}
          <div className="mt-3 rounded-xl bg-slate-100 p-2">
            <div className="relative overflow-hidden rounded-xl bg-[#0b1a66]">
              <div className="flex h-10 w-full">
                {k.supplierBreakdown.map((pct: number, i: number) => (
                  <div
                    key={i}
                    style={{ width: `${pct}%` }}
                    className={[
                      "h-full",
                      i % 2 ? "bg-[#2a6cf6]" : "bg-[#062063]",
                      i === 2 ? "bg-[#94e0e2]" : "",
                    ].join(" ")}
                  />
                ))}
              </div>
              {/* one example white badge showing 32% like screenshot */}
              <div className="absolute left-1/4 top-1/2 -translate-y-1/2 rounded-md bg-white/20 px-2 py-0.5 text-xs text-white backdrop-blur">
                32%
              </div>
            </div>
          </div>

          {/* simple legend */}
          <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-slate-700">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#0b1a66]" />
                SKF
              </div>
            ))}
          </div>
        </div>

        {/* Right: Market mix index */}
        <div className="card p-5">
          <div className="mb-2 text-lg font-semibold">Market mix index</div>
          <MarketMix data={k.marketMix} />
          <div className="mt-4 flex items-center justify-between text-xs text-slate-600">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#0b1a66]" /> Purchase price
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full border border-[#0b1a66]" /> Estimated price
              </span>
            </div>
            <div className="flex items-center gap-6">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-4 rounded bg-[#e2f0ff]" /> Price below estimate
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-4 rounded bg-[#eef2ff]" /> Price above estimate
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
