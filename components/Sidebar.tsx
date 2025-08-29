"use client";
import { LayoutDashboard, Search, BarChart2, Database, PieChart, Users, Package, Settings, Bell } from "lucide-react";
const IconButton=({children,active=false}:{children:React.ReactNode;active?:boolean})=>(
  <button className={`my-0.5 inline-flex h-9 w-9 items-center justify-center rounded-xl ${active?"bg-slate-100 text-black":"text-slate-600 hover:bg-slate-100"}`}>{children}</button>
);
export default function Sidebar(){
  return(<aside className="fixed inset-y-0 left-0 z-40 hidden w-14 flex-col items-center justify-between border-r border-slate-200 bg-white pt-3 md:flex">
    <div className="flex flex-col items-center gap-1">
      <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500 text-white shadow-sm">D</div>
      <IconButton active><LayoutDashboard className="h-4 w-4"/></IconButton>
      <IconButton><Search className="h-4 w-4"/></IconButton>
      <IconButton ><BarChart2 className="h-4 w-4"/></IconButton>
      <IconButton><Database className="h-4 w-4"/></IconButton>
      <IconButton><PieChart className="h-4 w-4"/></IconButton>
      <IconButton><Users className="h-4 w-4"/></IconButton>
      <IconButton><Package className="h-4 w-4"/></IconButton>
      <IconButton><Settings className="h-4 w-4"/></IconButton>
    </div>
    <div className="mb-3 flex flex-col items-center gap-2">
      <button className="icon-btn"><Bell className="h-4 w-4"/></button>
      <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">JD</div>
    </div>
  </aside>);
}