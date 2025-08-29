"use client";
import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function StackedBar({ data }: { data: any[] }) {
  // Delay rendering until after client mount so ResponsiveContainer gets a real width
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // optional: defensive guard
  if (!mounted || !Array.isArray(data)) {
    return <div className="h-[220px] w-full" />; // keeps layout stable
  }

  // nice ticks for Y-axis
  const maxY = Math.max(0, ...data.map(d => (d.consumables ?? 0) + (d.non ?? 0)));
  const step = 50;
  const niceMax = Math.ceil(maxY / step) * step || step;
  const ticks = Array.from({ length: niceMax / step + 1 }, (_, i) => i * step);

  return (
    <div className="h-[220px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ left: 8, right: 8, top: 8, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#e5e7eb" />
          <XAxis
            dataKey="m"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#64748b", fontSize: 12 }}
          />
          <YAxis
            ticks={ticks}
            domain={[0, niceMax]}
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#64748b", fontSize: 12 }}
          />
          <Tooltip
            cursor={{ fill: "rgba(0,0,0,0.04)" }}
            contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb" }}
          />
          <Bar dataKey="consumables" name="Consumables" stackId="a" fill="#84c1ff" radius={[6, 6, 0, 0]} />
          <Bar dataKey="non" name="Non-consumables" stackId="a" fill="#0f172a" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
