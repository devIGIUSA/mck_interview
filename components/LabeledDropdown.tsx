"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";

type Props = {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  className?: string;
  buttonClassName?: string;
};

export default function LabeledDropdown({
  label,
  value,
  options,
  onChange,
  className = "",
  buttonClassName = "",
}: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current) return;
      if (open && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <div className="relative rounded-xl border border-slate-200 bg-white">
        {/* floating label in top-left border */}
        <span className="absolute -top-2 left-2 bg-white px-1 text-xs text-slate-500">
          {label}
        </span>

        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}
          className={`flex items-center justify-between gap-2 rounded-xl px-2 py-1.5 text-sm font-medium text-slate-900 min-w-[160px] ${buttonClassName}`}
        >
          <span className="truncate">{value}</span>
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      </div>

      {open && (
        <div
          role="listbox"
          className="absolute z-40 mt-1 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg"
        >
          {options.map((opt) => {
            const active = opt === value;
            return (
              <button
                key={opt}
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between px-3 py-2 text-sm hover:bg-slate-50 ${
                  active ? "font-medium text-slate-900" : "text-slate-700"
                }`}
              >
                <span className="truncate">{opt}</span>
                {active && <Check className="h-4 w-4" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
