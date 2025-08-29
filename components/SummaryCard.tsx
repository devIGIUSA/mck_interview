"use client";
import { memo } from "react";
import { HelpCircle, ShoppingCart } from "lucide-react";

export type SummaryItem = {
  title: string;
  value: string;
  subtitle?: string;
  prior: {
    label: string;
    value: string;
    delta: string;
    yoy: { value: string; direction: "up" | "down" };
  };
};

const Delta = ({ dir, text }: { dir: "up" | "down"; text: string }) => (
  <div
    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
      dir === "up" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
    }`}
  >
    <span
      className={`inline-block h-0 w-0 border-l-4 border-r-4 border-t-8 ${
        dir === "up"
          ? "border-t-emerald-600 border-l-transparent border-r-transparent"
          : "rotate-180 border-t-rose-600 border-l-transparent border-r-transparent"
      }`}
    />
    {text}
  </div>
);

function SummaryCardBase({
  item,
  className = "",
}: {
  item: SummaryItem;
  className?: string;
}) {
  return (
    <div className={`card p-4 h-full ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2 text-slate-500">
          <div className="rounded-xl border border-slate-200 p-1.5">
            <ShoppingCart className="h-4 w-4" />
          </div>
          <span className="text-sm font-medium">{item.title}</span>
        </div>
        <button className="text-slate-400 hover:text-slate-600" aria-label="Help">
          <HelpCircle className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3 text-3xl font-semibold tracking-tight">{item.value}</div>

      {item.subtitle && (
        <div className="mt-1 text-xs text-slate-500">{item.subtitle}</div>
      )}

      <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
        <span>{item.prior.label}:</span>
        <span className="font-medium text-slate-700">{item.prior.value}</span>
        <span
          className={
            item.prior.delta.trim().startsWith("-")
              ? "text-rose-600"
              : "text-emerald-600"
          }
        >
          ({item.prior.delta})
        </span>
        <Delta dir={item.prior.yoy.direction} text={item.prior.yoy.value} />
      </div>
    </div>
  );
}

const SummaryCard = memo(SummaryCardBase);
export default SummaryCard;
