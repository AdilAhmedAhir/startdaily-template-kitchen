"use client";

import React, { useState, useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  ChefHat,
  Clock,
  Flame,
  MapPin,
  TrendingUp,
  TrendingDown,
  Timer,
  Bell,
  Settings,
  Search,
  Utensils,
  Bike,
  ShoppingBag,
  AlertTriangle,
  CheckCircle2,
  CircleDot,
  MoreVertical,
  ArrowUpRight,
  DollarSign,
  Users,
  Star,
} from "lucide-react";

// ─── Dummy Data ────────────────────────────────────────────────────────────────

interface Order {
  id: string;
  items: string;
  platform: string;
  time: string;
  prepTime: number;
  total: string;
  priority: string;
}

const locations = [
  {
    name: "Downtown Hub",
    orders: {
      new: [
        { id: "KS-4201", items: "2x Truffle Burger, 1x Loaded Fries", platform: "UberEats", time: "2 min ago", prepTime: 18, total: "$34.50", priority: "rush" },
        { id: "KS-4202", items: "1x Poke Bowl, 1x Miso Soup", platform: "FoodPanda", time: "4 min ago", prepTime: 12, total: "$22.00", priority: "normal" },
      ] as Order[],
      preparing: [
        { id: "KS-4198", items: "3x BBQ Wings, 2x Coleslaw", platform: "UberEats", time: "8 min ago", prepTime: 15, total: "$41.00", priority: "normal" },
        { id: "KS-4199", items: "1x Wagyu Steak Bowl", platform: "FoodPanda", time: "6 min ago", prepTime: 22, total: "$28.90", priority: "rush" },
        { id: "KS-4200", items: "2x Caesar Wrap, 1x Smoothie", platform: "UberEats", time: "10 min ago", prepTime: 10, total: "$26.50", priority: "normal" },
      ] as Order[],
      ready: [
        { id: "KS-4195", items: "1x Grilled Salmon Set", platform: "FoodPanda", time: "14 min ago", prepTime: 0, total: "$31.00", priority: "normal" },
        { id: "KS-4196", items: "2x Chicken Katsu Curry", platform: "UberEats", time: "12 min ago", prepTime: 0, total: "$36.00", priority: "normal" },
      ] as Order[],
      dispatched: [
        { id: "KS-4190", items: "1x Family Feast Box", platform: "UberEats", time: "20 min ago", prepTime: 0, total: "$58.00", priority: "normal" },
      ] as Order[],
    },
  },
  {
    name: "Westside Kitchen",
    orders: {
      new: [
        { id: "WK-3310", items: "1x Pad Thai, 2x Spring Rolls", platform: "FoodPanda", time: "1 min ago", prepTime: 14, total: "$27.50", priority: "rush" },
      ] as Order[],
      preparing: [
        { id: "WK-3308", items: "2x Margherita Pizza, 1x Garlic Bread", platform: "UberEats", time: "7 min ago", prepTime: 20, total: "$38.00", priority: "normal" },
        { id: "WK-3309", items: "1x Ramen Deluxe", platform: "FoodPanda", time: "5 min ago", prepTime: 16, total: "$19.90", priority: "normal" },
      ] as Order[],
      ready: [
        { id: "WK-3305", items: "3x Taco Combo", platform: "UberEats", time: "15 min ago", prepTime: 0, total: "$42.00", priority: "normal" },
      ] as Order[],
      dispatched: [
        { id: "WK-3300", items: "1x Sushi Platter (24pc)", platform: "FoodPanda", time: "22 min ago", prepTime: 0, total: "$52.00", priority: "normal" },
        { id: "WK-3301", items: "2x Burrito Bowl", platform: "UberEats", time: "18 min ago", prepTime: 0, total: "$24.00", priority: "normal" },
      ] as Order[],
    },
  },
  {
    name: "Eastpark Station",
    orders: {
      new: [
        { id: "EP-5501", items: "1x Açaí Bowl, 1x Green Juice", platform: "UberEats", time: "3 min ago", prepTime: 8, total: "$18.50", priority: "normal" },
        { id: "EP-5502", items: "2x Shawarma Plate", platform: "FoodPanda", time: "1 min ago", prepTime: 15, total: "$32.00", priority: "rush" },
      ] as Order[],
      preparing: [
        { id: "EP-5499", items: "1x Lobster Mac & Cheese", platform: "UberEats", time: "9 min ago", prepTime: 25, total: "$29.00", priority: "rush" },
      ] as Order[],
      ready: [
        { id: "EP-5497", items: "2x Chicken Teriyaki Don", platform: "FoodPanda", time: "13 min ago", prepTime: 0, total: "$28.00", priority: "normal" },
        { id: "EP-5498", items: "1x Mediterranean Platter", platform: "UberEats", time: "11 min ago", prepTime: 0, total: "$35.50", priority: "normal" },
      ] as Order[],
      dispatched: [
        { id: "EP-5494", items: "1x Thai Green Curry Set", platform: "FoodPanda", time: "25 min ago", prepTime: 0, total: "$23.00", priority: "normal" },
      ] as Order[],
    },
  },
];

const revenueByPlatform = [
  { name: "UberEats", value: 58, color: "#f97316", amount: "$142,800" },
  { name: "FoodPanda", value: 34, color: "#f472b6", amount: "$83,640" },
  { name: "DoorDash", value: 8, color: "#fbbf24", amount: "$19,680" },
];

const peakHourData = [
  { hour: "11AM", downtown: 8, westside: 6, eastpark: 5 },
  { hour: "12PM", downtown: 14, westside: 11, eastpark: 9 },
  { hour: "1PM", downtown: 18, westside: 15, eastpark: 12 },
  { hour: "2PM", downtown: 12, westside: 9, eastpark: 8 },
  { hour: "5PM", downtown: 10, westside: 8, eastpark: 7 },
  { hour: "6PM", downtown: 16, westside: 13, eastpark: 11 },
  { hour: "7PM", downtown: 22, westside: 18, eastpark: 14 },
  { hour: "8PM", downtown: 25, westside: 20, eastpark: 16 },
  { hour: "9PM", downtown: 20, westside: 16, eastpark: 13 },
  { hour: "10PM", downtown: 12, westside: 10, eastpark: 8 },
];

const bottlenecks = [
  { station: "Grill Station", location: "Downtown Hub", avgTime: "18 min", capacity: 92, status: "critical" },
  { station: "Wok Station", location: "Eastpark Station", avgTime: "14 min", capacity: 78, status: "warning" },
  { station: "Salad Prep", location: "Westside Kitchen", avgTime: "6 min", capacity: 45, status: "normal" },
  { station: "Dessert Counter", location: "Downtown Hub", avgTime: "8 min", capacity: 35, status: "normal" },
];

// ─── Animation Variants ────────────────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
} as const satisfies Variants;

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
} as const satisfies Variants;

// ─── Helper Components ─────────────────────────────────────────────────────────

function PlatformBadge({ platform }: { platform: string }) {
  const styles: Record<string, string> = {
    UberEats: "bg-[#f97316]/15 text-[#fb923c] border-[#f97316]/30",
    FoodPanda: "bg-[#f472b6]/15 text-[#f472b6] border-[#f472b6]/30",
    DoorDash: "bg-[#fbbf24]/15 text-[#fbbf24] border-[#fbbf24]/30",
  };
  return (
    <span className={`${styles[platform] || ""} px-2 py-0.5 rounded-md text-[10px] font-semibold border`}>
      {platform}
    </span>
  );
}

function PriorityDot({ priority }: { priority: string }) {
  if (priority !== "rush") return null;
  return (
    <span className="relative flex h-2 w-2">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
    </span>
  );
}

const columnConfig: Record<string, { label: string; icon: React.ElementType; colorClass: string; dotClass: string }> = {
  new: { label: "New Orders", icon: Flame, colorClass: "text-[#fb923c]", dotClass: "bg-[#f97316]" },
  preparing: { label: "Preparing", icon: ChefHat, colorClass: "text-[#fbbf24]", dotClass: "bg-[#f59e0b]" },
  ready: { label: "Ready", icon: CheckCircle2, colorClass: "text-[#4ade80]", dotClass: "bg-[#22c55e]" },
  dispatched: { label: "Dispatched", icon: Bike, colorClass: "text-[#818cf8]", dotClass: "bg-[#6366f1]" },
};

// ─── Main Dashboard ────────────────────────────────────────────────────────────

export default function KitchenDashboard() {
  const [activeLocation, setActiveLocation] = useState(0);
  const [currentTime, setCurrentTime] = useState("");
  const [totalOrders, setTotalOrders] = useState(284);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(
        new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
      );
      setTotalOrders((p) => p + Math.floor(Math.random() * 2));
    }, 1000);
    setCurrentTime(
      new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
    );
    return () => clearInterval(timer);
  }, []);

  const kpis = [
    { label: "Total Orders Today", value: totalOrders.toString(), sub: "Across 3 locations", icon: ShoppingBag, trend: "+14%", trendUp: true, color: "#f97316" },
    { label: "Avg Prep Time", value: "14.2 min", sub: "Target: 15 min", icon: Timer, trend: "-8%", trendUp: true, color: "#fbbf24" },
    { label: "Revenue Today", value: "$12,840", sub: "All platforms", icon: DollarSign, trend: "+22%", trendUp: true, color: "#f97316" },
    { label: "Customer Rating", value: "4.8", sub: "Last 7 days avg", icon: Star, trend: "+0.2", trendUp: true, color: "#fbbf24" },
  ];

  const activeOrders = locations[activeLocation].orders;

  return (
    <div className="min-h-screen mesh-charcoal grid-charcoal">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="sticky top-0 z-50 border-b border-[#3f3f46] bg-[#18181b]/80 backdrop-blur-xl"
      >
        <div className="max-w-[1600px] mx-auto px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#f97316] to-[#f59e0b] flex items-center justify-center shadow-lg shadow-orange-900/30">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-[#f97316] rounded-full pulse-fire" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">
                <span className="text-[#f97316] fire-glow">KitchenSync</span>{" "}
                <span className="text-[#a1a1aa] font-medium">HQ</span>
              </h1>
              <p className="text-[10px] tracking-[0.18em] text-[#52525b] uppercase font-semibold">
                Powered by Start Daily HQ
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2">
            {locations.map((loc, i) => (
              <button
                key={i}
                onClick={() => setActiveLocation(i)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${activeLocation === i
                    ? "bg-[#f97316]/15 text-[#fb923c] border border-[#f97316]/30"
                    : "text-[#71717a] hover:text-[#a1a1aa] hover:bg-[#27272a] border border-transparent"
                  }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                {loc.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#71717a]">
              <CircleDot className="w-3.5 h-3.5 text-[#f97316]" />
              <span className="text-[#f97316]">{currentTime || "--:--:--"}</span>
            </div>
            <button className="relative p-2 rounded-xl hover:bg-[#27272a] transition-colors">
              <Bell className="w-5 h-5 text-[#71717a]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <button className="p-2 rounded-xl hover:bg-[#27272a] transition-colors">
              <Settings className="w-5 h-5 text-[#71717a]" />
            </button>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#f97316] to-[#f59e0b] flex items-center justify-center text-sm font-bold text-white">
              SD
            </div>
          </div>
        </div>
      </motion.header>

      {/* ── Main Content ───────────────────────────────────────────── */}
      <main className="max-w-[1600px] mx-auto px-6 py-6">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((kpi, i) => (
              <motion.div key={i} variants={itemVariants} className="kitchen-card p-5 group">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${kpi.color}15` }}>
                    <kpi.icon className="w-5 h-5" style={{ color: kpi.color }} />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-semibold ${kpi.trendUp ? "text-emerald-400" : "text-red-400"}`}>
                    {kpi.trendUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                    <span>{kpi.trend}</span>
                  </div>
                </div>
                <p className="text-xs text-[#a1a1aa] mb-0.5">{kpi.label}</p>
                <p className="text-2xl font-bold font-mono tracking-tight" style={{ color: kpi.color }}>
                  {kpi.value}
                </p>
                <p className="text-[11px] text-[#52525b] mt-1">{kpi.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* Kanban Board */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-base font-semibold flex items-center gap-2">
                <Utensils className="w-4 h-4 text-[#f97316]" />
                Live Orders — {locations[activeLocation].name}
              </h2>
              <span className="flex items-center gap-1.5 text-xs text-[#f97316]">
                <span className="w-2 h-2 rounded-full bg-[#f97316] pulse-fire" />
                Live
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              {(["new", "preparing", "ready", "dispatched"] as const).map((col) => {
                const config = columnConfig[col];
                const orders = activeOrders[col];
                const Icon = config.icon;
                return (
                  <div key={col} className="kanban-column p-3">
                    <div className="flex items-center justify-between mb-3 px-1">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${config.dotClass}`} />
                        <span className={`text-xs font-semibold ${config.colorClass}`}>{config.label}</span>
                        <span className="text-[10px] bg-[#3f3f46] text-[#a1a1aa] px-1.5 py-0.5 rounded-md font-mono">{orders.length}</span>
                      </div>
                      <Icon className={`w-4 h-4 ${config.colorClass}`} />
                    </div>
                    <div className="space-y-2 max-h-[320px] overflow-y-auto custom-scrollbar pr-1">
                      {orders.map((order, oi) => (
                        <motion.div
                          key={order.id}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.2 + oi * 0.05 }}
                          className="kanban-card p-3"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold font-mono text-[#fafafa]">{order.id}</span>
                              <PriorityDot priority={order.priority} />
                            </div>
                            <PlatformBadge platform={order.platform} />
                          </div>
                          <p className="text-[11px] text-[#a1a1aa] leading-relaxed mb-2">{order.items}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-[10px] text-[#71717a]">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {order.time}
                              </span>
                              {order.prepTime > 0 && (
                                <span className="flex items-center gap-1 text-[#fbbf24] timer-active">
                                  <Timer className="w-3 h-3" />
                                  {order.prepTime}m
                                </span>
                              )}
                            </div>
                            <span className="text-xs font-bold font-mono text-[#fafafa]">{order.total}</span>
                          </div>
                        </motion.div>
                      ))}
                      {orders.length === 0 && (
                        <div className="text-center py-6 text-[11px] text-[#52525b]">No orders</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Bottom Row: Platform Revenue Pie + Peak Hour Chart + Bottlenecks */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Platform Revenue Pie */}
            <motion.div variants={itemVariants} className="kitchen-card p-6">
              <h2 className="text-sm font-semibold flex items-center gap-2 mb-1">
                <DollarSign className="w-4 h-4 text-[#f97316]" />
                Revenue by Platform
              </h2>
              <p className="text-[11px] text-[#52525b] mb-4">Last 30 days — $246,120 total</p>
              <div className="flex items-center justify-center">
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie
                      data={revenueByPlatform}
                      cx="50%"
                      cy="50%"
                      innerRadius={48}
                      outerRadius={78}
                      paddingAngle={4}
                      dataKey="value"
                      strokeWidth={0}
                    >
                      {revenueByPlatform.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2.5 mt-3">
                {revenueByPlatform.map((p, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
                      <span className="text-xs text-[#a1a1aa]">{p.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-[#fafafa] font-semibold">{p.amount}</span>
                      <span className="text-[11px] font-mono text-[#71717a]">{p.value}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Peak Hour Bottleneck Chart */}
            <motion.div variants={itemVariants} className="kitchen-card p-6 lg:col-span-2">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-sm font-semibold flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#fbbf24]" />
                    Peak-Hour Prep Time Bottlenecks
                  </h2>
                  <p className="text-[11px] text-[#52525b] mt-0.5">Orders per location during peak windows</p>
                </div>
                <div className="flex items-center gap-3 text-[10px]">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#f97316]" />Downtown</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#fbbf24]" />Westside</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#fb923c]" />Eastpark</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={peakHourData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" vertical={false} />
                  <XAxis dataKey="hour" stroke="#71717a" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#71717a" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ background: "#27272a", border: "1px solid #3f3f46", borderRadius: "10px", boxShadow: "0 8px 24px rgba(0,0,0,0.4)" }}
                    labelStyle={{ color: "#fafafa", fontWeight: 600, fontSize: 12 }}
                    itemStyle={{ fontSize: 11 }}
                  />
                  <Bar dataKey="downtown" name="Downtown" fill="#f97316" radius={[3, 3, 0, 0]} barSize={14} />
                  <Bar dataKey="westside" name="Westside" fill="#fbbf24" radius={[3, 3, 0, 0]} barSize={14} />
                  <Bar dataKey="eastpark" name="Eastpark" fill="#fb923c" radius={[3, 3, 0, 0]} barSize={14} />
                </BarChart>
              </ResponsiveContainer>

              {/* Station Bottleneck Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5 pt-4 border-t border-[#3f3f46]">
                {bottlenecks.map((b, i) => (
                  <div key={i} className="p-3 rounded-xl bg-[#18181b]/60 border border-[#3f3f46]">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`w-2 h-2 rounded-full ${b.status === "critical" ? "bg-red-500" : b.status === "warning" ? "bg-amber-400" : "bg-emerald-400"}`} />
                      <span className="text-[10px] text-[#52525b]">{b.location}</span>
                    </div>
                    <p className="text-xs font-semibold text-[#fafafa]">{b.station}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[11px] font-mono text-[#f97316]">{b.avgTime}</span>
                      <div className="w-12 h-1.5 bg-[#3f3f46] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${b.capacity}%`,
                            background: b.status === "critical" ? "#ef4444" : b.status === "warning" ? "#f59e0b" : "#22c55e",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Footer */}
          <motion.footer
            variants={itemVariants}
            className="flex items-center justify-between py-6 border-t border-[#3f3f46] text-[11px] text-[#52525b]"
          >
            <p>© 2025 Start Daily HQ. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                3 kitchens online
              </span>
              <span>v1.8.0</span>
            </div>
          </motion.footer>
        </motion.div>
      </main>
    </div>
  );
}
