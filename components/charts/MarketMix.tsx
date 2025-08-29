"use client";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceArea,
} from "recharts";

export default function MarketMix({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ left: 8, right: 8, top: 8, bottom: 0 }}>
        {/* shaded band between 100% and 150% across all months */}
        <ReferenceArea x1="Jan" x2="Dec" y1={100} y2={150} fill="#dbeafe" fillOpacity={0.5} />
        <CartesianGrid vertical={false} stroke="#e5e7eb" />
        <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
        <YAxis
          domain={[50, 250]}
          ticks={[50, 100, 150, 200, 250]}
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#64748b", fontSize: 12 }}
          tickFormatter={(v) => `${v}%`}
        />
        <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb" }} />
        <Line type="monotone" dataKey="purchase" stroke="#0b1a66" strokeWidth={2.5} dot={{ r: 3 }} />
        <Line type="monotone" dataKey="estimate" stroke="#0b1a66" strokeDasharray="4 4" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
