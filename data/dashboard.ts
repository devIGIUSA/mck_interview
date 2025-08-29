const dashboardData = {
  user: { name: "Dev" },
  brand: { product: "Bearings" },
  currency: { selected: "EURO", options: ["EURO", "USD", "GBP"] },
  period: { selected: "2024 -2025", options: ["2024 -2025", "2023 -2024", "2022 -2023"] },
  tabs: [
  { key: "spend",     label: "Spend",     icon: "shopping-cart" },
  { key: "market",    label: "Market",    icon: "line-chart" },
  { key: "suppliers", label: "Suppliers", icon: "building-2" }, // or "users"
],
  summary: [
    {
      title: "Total spend",
      value: "191.7 M",
      prior: { label: "Prior year", value: "176.7 M", delta: "+15 M", yoy: { value: "2.67% YOY", direction: "up" } },
    },
    {
      title: "No. of transaction",
      value: "168.7 M",
      subtitle: "Non-contracted",
      prior: { label: "Prior year", value: "183.7 M", delta: "-15 M", yoy: { value: "2.67% YOY", direction: "down" } },
    },
    {
      title: "No. of PO",
      value: "36 K",
      subtitle: "Single source material spend",
      prior: { label: "Prior year", value: "26 K", delta: "+15 K", yoy: { value: "2.67% YOY", direction: "up" } },
    },
    {
      title: "Miscellaneous KPIs",
      value: "121.4 M",
      prior: { label: "Prior year", value: "136.4 M", delta: "+15 M", yoy: { value: "2.67% YOY", direction: "up" } },
    },
    // --- added dummies ---
    {
      title: "Avg. PR → PO",
      value: "26 days",
      prior: { label: "Prior year", value: "29 days", delta: "-3 days", yoy: { value: "−10.3% YOY", direction: "down" } },
    },
    {
      title: "Contract compliance",
      value: "82%",
      prior: { label: "Prior year", value: "76%", delta: "+6%", yoy: { value: "7.9% YOY", direction: "up" } },
    },
  ],
 cards: [
  {
    key: "regions",
    title: "Regions",
    headerNote: "Plants by key levers and impact",
    metrics: [
      { label: "Regional spend", value: "12.3M" },
      { label: "On time delivery rate", value: "46.8 %" },
      { label: "Contract compliance", value: "21 days" },
    ],
    chart: { data: [
          { m: "01", consumables: 120, non: 140 },
          { m: "02", consumables: 80, non: 65 },
          { m: "03", consumables: 70, non: 60 },
          { m: "04", consumables: 55, non: 55 },
          { m: "05", consumables: 65, non: 65 },
          { m: "06", consumables: 80, non: 80 },
          { m: "07", consumables: 95, non: 100 },
          { m: "08", consumables: 110, non: 150 },
        ], },

    // NEW: data for the maximized panel
    expanded: {
      kpis: [
        { label: "Total spend", value: "10.9M" },
        { label: "Category volatility", value: "32%" },
        { label: "Spend link to indexes", value: "7.07M" },
      ],
      supplierBreakdown: [32, 26, 14, 11, 7, 4, 3, 3], // must sum ~100
      marketMix: [
        { m: "Jan", purchase: 100, estimate: 140 },
        { m: "Feb", purchase: 120, estimate: 135 },
        { m: "Mar", purchase: 125, estimate: 160 },
        { m: "Apr", purchase: 140, estimate: 150 },
        { m: "May", purchase: 165, estimate: 140 },
        { m: "Jun", purchase: 165, estimate: 100 },
        { m: "Jul", purchase: 150, estimate: 135 },
        { m: "Aug", purchase: 180, estimate: 115 },
        { m: "Sep", purchase: 180, estimate: 105 },
        { m: "Oct", purchase: 160, estimate: 120 },
        { m: "Nov", purchase: 180, estimate: 90 },
        { m: "Dec", purchase: 180, estimate: 90 },
      ],
    },
  },
    {
      key: "plants",
      title: "Plants",
      headerNote: "Plants by key levers and impact",
      metrics: [
        { label: "Plant spend", value: "12.3M" },
        { label: "PR to PO", value: "26 days" },
        { label: "No. of single source material", value: "57" },
      ],
      chart: {
        data: [
          { m: "01", consumables: 120, non: 140 },
          { m: "02", consumables: 80, non: 65 },
          { m: "03", consumables: 70, non: 60 },
          { m: "04", consumables: 55, non: 55 },
          { m: "05", consumables: 65, non: 65 },
          { m: "06", consumables: 80, non: 80 },
          { m: "07", consumables: 95, non: 100 },
          { m: "08", consumables: 110, non: 150 },
        ],
      },
       expanded: {
      kpis: [
        { label: "Total spend", value: "10.9M" },
        { label: "Category volatility", value: "32%" },
        { label: "Spend link to indexes", value: "7.07M" },
      ],
      supplierBreakdown: [32, 26, 14, 11, 7, 4, 3, 3], // must sum ~100
      marketMix: [
        { m: "Jan", purchase: 100, estimate: 140 },
        { m: "Feb", purchase: 120, estimate: 135 },
        { m: "Mar", purchase: 125, estimate: 160 },
        { m: "Apr", purchase: 140, estimate: 150 },
        { m: "May", purchase: 165, estimate: 140 },
        { m: "Jun", purchase: 165, estimate: 100 },
        { m: "Jul", purchase: 150, estimate: 135 },
        { m: "Aug", purchase: 180, estimate: 115 },
        { m: "Sep", purchase: 180, estimate: 105 },
        { m: "Oct", purchase: 160, estimate: 120 },
        { m: "Nov", purchase: 180, estimate: 90 },
        { m: "Dec", purchase: 180, estimate: 90 },
      ],
    },
    },
    {
      key: "suppliers",
      title: "Suppliers",
      headerNote: "Plants by key levers and impact",
      metrics: [
        { label: "Supplier spend", value: "12.3 M" },
        { label: "Key suppliers", value: "98" },
        { label: "Tail suppliers", value: "102" },
      ],
      chart: {
        data: [
          { m: "01", consumables: 120, non: 140 },
          { m: "02", consumables: 90, non: 70 },
          { m: "03", consumables: 75, non: 65 },
          { m: "04", consumables: 60, non: 55 },
          { m: "05", consumables: 70, non: 60 },
          { m: "06", consumables: 85, non: 80 },
          { m: "07", consumables: 95, non: 100 },
          { m: "08", consumables: 110, non: 150 },
        ],
      },
       expanded: {
      kpis: [
        { label: "Total spend", value: "10.9M" },
        { label: "Category volatility", value: "32%" },
        { label: "Spend link to indexes", value: "7.07M" },
      ],
      supplierBreakdown: [32, 26, 14, 11, 7, 4, 3, 3], // must sum ~100
      marketMix: [
        { m: "Jan", purchase: 100, estimate: 140 },
        { m: "Feb", purchase: 120, estimate: 135 },
        { m: "Mar", purchase: 125, estimate: 160 },
        { m: "Apr", purchase: 140, estimate: 150 },
        { m: "May", purchase: 165, estimate: 140 },
        { m: "Jun", purchase: 165, estimate: 100 },
        { m: "Jul", purchase: 150, estimate: 135 },
        { m: "Aug", purchase: 180, estimate: 115 },
        { m: "Sep", purchase: 180, estimate: 105 },
        { m: "Oct", purchase: 160, estimate: 120 },
        { m: "Nov", purchase: 180, estimate: 90 },
        { m: "Dec", purchase: 180, estimate: 90 },
      ],
    },
    },
    {
      key: "materials",
      title: "Materials",
      headerNote: "Plants by key levers and impact",
      metrics: [
        { label: "Material spend", value: "12.3M" },
        { label: "Single source material %", value: "26%" },
        { label: "Inventory turn", value: "9.8" },
      ],
      chart: {
        data: [
          { m: "01", consumables: 120, non: 140 },
          { m: "02", consumables: 90, non: 70 },
          { m: "03", consumables: 75, non: 65 },
          { m: "04", consumables: 60, non: 55 },
          { m: "05", consumables: 70, non: 60 },
          { m: "06", consumables: 85, non: 80 },
          { m: "07", consumables: 95, non: 100 },
          { m: "08", consumables: 110, non: 150 },
        ],
      },
       expanded: {
      kpis: [
        { label: "Total spend", value: "10.9M" },
        { label: "Category volatility", value: "32%" },
        { label: "Spend link to indexes", value: "7.07M" },
      ],
      supplierBreakdown: [32, 26, 14, 11, 7, 4, 3, 3], // must sum ~100
      marketMix: [
        { m: "Jan", purchase: 100, estimate: 140 },
        { m: "Feb", purchase: 120, estimate: 135 },
        { m: "Mar", purchase: 125, estimate: 160 },
        { m: "Apr", purchase: 140, estimate: 150 },
        { m: "May", purchase: 165, estimate: 140 },
        { m: "Jun", purchase: 165, estimate: 100 },
        { m: "Jul", purchase: 150, estimate: 135 },
        { m: "Aug", purchase: 180, estimate: 115 },
        { m: "Sep", purchase: 180, estimate: 105 },
        { m: "Oct", purchase: 160, estimate: 120 },
        { m: "Nov", purchase: 180, estimate: 90 },
        { m: "Dec", purchase: 180, estimate: 90 },
      ],
    },
    },
  ],
};
export default dashboardData;
