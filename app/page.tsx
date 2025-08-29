"use client";
import { useState } from "react";
import { LayoutGroup, AnimatePresence, motion } from "framer-motion";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import TabNav from "@/components/TabNav";
import DetailCard from "@/components/DetailCard";
import DetailExpanded from "@/components/detail/DetailExpanded";
import SummaryCarousel from "@/components/SummaryCarousel";
import LabeledDropdown from "@/components/LabeledDropdown";
import BrandSelect from "@/components/BrandSelect";
import dashboard from "@/data/dashboard";
import { Filter, Edit3, Plus, X } from "lucide-react";

export default function Page() {
  const [activeTab, setActiveTab] = useState(dashboard.tabs[0].key);
  const [currency, setCurrency] = useState(dashboard.currency.selected);
  const [period, setPeriod] = useState(dashboard.period.selected);
  const [expandedKey, setExpandedKey] = useState<string | null>(null);

  const data = {
    ...dashboard,
    currency: { ...dashboard.currency, selected: currency },
    period: { ...dashboard.period, selected: period },
  };

  const expandedCard = data.cards.find((c: any) => c.key === expandedKey) || null;


  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <Topbar data={data} />

      <main className="mx-auto max-w-[1600px] px-6 pt-4 md:pl-20">
        {/* Tabs + Filters row */}
        <div className="mb-4 bg-white py-4 px-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Tabs */}
          <div className="flex items-center gap-6">
            <TabNav tabs={data.tabs} value={activeTab} onChange={setActiveTab} />
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <LabeledDropdown
              label="Currency"
              value={currency}
              options={dashboard.currency.options}
              onChange={setCurrency}
            />
            <LabeledDropdown
              label="Period"
              value={period}
              options={dashboard.period.options}
              onChange={setPeriod}
            />

            <button className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <Filter className="h-4 w-4" /> Filters
            </button>
            <button className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <Edit3 className="h-4 w-4" /> Edit KPI&apos;s
            </button>
            <button className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-3 py-2 text-sm font-medium text-white shadow">
              <Plus className="h-4 w-4" /> Create your dashboard
            </button>
          </div>
        </div>
        </div>

        {/* KPI carousel (4 visible; next/prev for the rest) */}
        <SummaryCarousel items={data.summary} />

        {/* Clear data chip */}
        <div className="mt-5">
          <button className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50">
            Clear data <X className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </button>
        </div>

        {/* Four detail cards */}
          <LayoutGroup>
          <AnimatePresence mode="popLayout">
            {!expandedCard ? (
              <motion.div
                key="grid"
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-4 md-grid-cols-2"
              >
                {data.cards.map((c: any) => (
                  <motion.div key={c.key} layoutId={`detail-${c.key}`}>
                    <DetailCard card={c} onMaximize={(k) => setExpandedKey(k)} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="expanded"
                layoutId={`detail-${expandedCard.key}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-4"
              >
                <DetailExpanded card={expandedCard} onBack={() => setExpandedKey(null)} />
              </motion.div>
            )}
          </AnimatePresence>
        </LayoutGroup>
      </main>
    </div>
  );
}
