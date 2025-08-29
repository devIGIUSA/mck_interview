"use client";
import {
  ShoppingCart, LineChart, Building2, Users, Layers, PackageSearch,
} from "lucide-react";

type Tab = { key: string; label: string; icon?: string };

const iconMap: Record<string, React.ComponentType<any>> = {
  "shopping-cart": ShoppingCart,
  "line-chart": LineChart,
  "building-2": Building2,
  users: Users,
  layers: Layers,
  "package-search": PackageSearch,
};

export default function TabNav({
  tabs,
  value,
  onChange,
}: {
  tabs: Tab[];
  value: string;              // active key
  onChange: (key: string) => void;
}) {
  return (
    <nav className="border-slate-200">
      <ul className="flex gap-6 overflow-x-auto" role="tablist">
        {tabs.map((t) => {
          const active = t.key === value;
          const Icon = iconMap[t.icon ?? "line-chart"] ?? LineChart;
          return (
            <li key={t.key} role="presentation">
              <button
                role="tab"
                aria-selected={active}
                onClick={() => onChange(t.key)}
                className={`group flex items-center gap-2 border-b-2 pb-3 text-sm font-medium outline-none transition-colors ${
                  active
                    ? "border-slate-900 text-slate-900"
                    : "border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300"
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? "text-slate-900" : "text-slate-500 group-hover:text-slate-900"}`} />
                {t.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
