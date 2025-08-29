"use client";
import { ChevronDown, CloudMoonRain } from "lucide-react";

const OPTIONS = ["Bearings", "Gears", "Fasteners", "Lubricants"];

export default function BrandSelect({ value }: { value: string }) {
  return (
    <div className="relative hidden md:block">
      <div className="relative rounded-xl border border-slate-200 bg-sky-400 ">
        

        <select
          defaultValue={value}
          className="peer block w-[180px] rounded-xl bg-transparent px-2 py-1.5 pr-8 text-sm font-medium text-slate-100 outline-none"
        >
          {OPTIONS.map((opt) => (
            <option style={{ color: "#000" }} key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
 </div>
    </div>
  );
}
