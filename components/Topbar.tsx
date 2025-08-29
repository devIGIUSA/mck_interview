"use client";
import { ChevronDown, Plus, Filter, Edit3 } from "lucide-react";
import BrandSelect from "@/components/BrandSelect";
export default function Topbar({data}:{data:any}){
  return(<div className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
    <div className="mx-auto max-w-[1400px] px-6">
      <div className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-sm text-slate-500">Welcome back,</div>
          <div className="text-sm font-semibold text-slate-900">{data.user.name}</div>
        </div>
        <div className="flex items-center gap-2">
  <BrandSelect value={data.brand.product} />
</div>
      </div>
      
    </div>
  </div>);
}