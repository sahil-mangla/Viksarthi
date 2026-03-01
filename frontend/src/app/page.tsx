"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Wallet,
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  MapPin,
  Star,
  Calendar,
  Cpu,
  Shield,
  Zap,
  ChevronRight,
  BarChart3,
  Coffee,
  ShoppingCart,
  Briefcase,
  Home,
  Dumbbell,
  Car,
  Ban,
  X,
  Smartphone,
  ArrowRight,
  Loader2,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";

// ─── Types ──────────────────────────────────────────────────────────────────────
type ModuleTab = "overview" | "samuday" | "vitt" | "samay";

// ─── Mock Data (matching seed_data.py) ──────────────────────────────────────────
const budgets = [
  { category: "Cafe", weekly_limit: 500, current_spent: 1350, icon: Coffee },
  { category: "Food Delivery", weekly_limit: 1000, current_spent: 1800, icon: ShoppingCart },
  { category: "Groceries", weekly_limit: 2000, current_spent: 1200, icon: ShoppingCart },
  { category: "Transport", weekly_limit: 800, current_spent: 450, icon: Car },
  { category: "Entertainment", weekly_limit: 600, current_spent: 200, icon: Star },
];

const transactions = [
  { merchant: "Starbucks", category: "Cafe", amount: 350, location: "MG Road", flagged: true, ai_advice: "You've visited cafes 4 times this week. Brewing coffee at home could save ₹1,200/month.", time: "2 hours ago" },
  { merchant: "Swiggy", category: "Food Delivery", amount: 480, location: "Home", flagged: true, ai_advice: "Food delivery spending is 80% over your weekly limit. Consider cooking tonight.", time: "5 hours ago" },
  { merchant: "BigBasket", category: "Groceries", amount: 890, location: "Online", flagged: false, ai_advice: null, time: "Yesterday" },
  { merchant: "Uber", category: "Transport", amount: 220, location: "Koramangala", flagged: false, ai_advice: null, time: "Yesterday" },
  { merchant: "Chai Point", category: "Cafe", amount: 150, location: "Indiranagar", flagged: true, ai_advice: "3rd cafe visit this week. Your Cafe budget is exceeded by ₹850.", time: "2 days ago" },
  { merchant: "Zomato", category: "Food Delivery", amount: 620, location: "Home", flagged: true, ai_advice: "Consider meal prepping on weekends to cut delivery costs by 60%.", time: "2 days ago" },
];

const timeEntries = [
  { context: "Office", duration: "9h 30m", icon: Briefcase, color: "#6366f1", suggestion: "Your deep focus window is 10 AM – 12 PM. Block this for uninterrupted work." },
  { context: "Cafe", duration: "1h 15m", icon: Coffee, color: "#f59e0b", suggestion: "You spent 75 mins at a cafe after work. A walk in the nearby park is free and more refreshing." },
  { context: "Home", duration: "2h 30m", icon: Home, color: "#10b981", suggestion: null },
  { context: "Gym", duration: "1h 15m", icon: Dumbbell, color: "#22c55e", suggestion: "Great consistency! You've hit the gym 4 times this week." },
  { context: "Commute", duration: "1h 10m", icon: Car, color: "#ef4444", suggestion: "Your commute averages 70 mins. Leaving 15 mins earlier could reduce it to 45 mins." },
];

const businesses = [
  { name: "Masala Library", category: "Restaurant", rating: 4.8, verified: true, location: "MG Road" },
  { name: "The Filter Coffee House", category: "Cafe", rating: 4.6, verified: true, location: "Indiranagar" },
  { name: "Farm Fresh Organics", category: "Grocery", rating: 4.3, verified: true, location: "Koramangala" },
  { name: "Green Leaf Pharmacy", category: "Health", rating: 4.1, verified: true, location: "Whitefield" },
  { name: "QuickBite Express", category: "Fast Food", rating: 3.2, verified: false, location: "HSR Layout" },
];

const events = [
  { title: "Weekend Street Food Festival", location: "Cubbon Park", date: "In 2 days", source: "Bangalore Mirror" },
  { title: "Free Yoga in the Park", location: "Lalbagh Gardens", date: "In 3 days", source: "Community Board" },
  { title: "Local Artisan Market", location: "Indiranagar", date: "In 5 days", source: "WhatsApp Community" },
];

const aiInsights = [
  "⚠️ Cafe: ₹850 over limit (170% exceeded)",
  "⚠️ Food Delivery: ₹800 over limit (80% exceeded)",
  "⚡ Groceries: Approaching limit – ₹800 remaining",
];

const scheduleInsights = [
  "🏢 You averaged 9+ hours at the office. Try to cap at 8 hours for better balance.",
  "☕ 1.3 hours at cafes. Consider a library or free co-working space nearby.",
  "🚗 1.2 hours commuting. Leaving 15 min earlier can cut this by 35%.",
  "💪 Great job staying active! Consistency is key.",
];

// ─── Animation Variants ─────────────────────────────────────────────────────────
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.06 } },
};

// ─── Component ──────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<ModuleTab>("overview");

  const tabs: { id: ModuleTab; label: string; icon: React.ElementType; color: string }[] = [
    { id: "overview", label: "Overview", icon: BarChart3, color: "#8b5cf6" },
    { id: "samuday", label: "SAMUDAY", icon: Users, color: "#10b981" },
    { id: "vitt", label: "VITT", icon: Wallet, color: "#f59e0b" },
    { id: "samay", label: "SAMAY", icon: Clock, color: "#6366f1" },
  ];

  return (
    <div className="min-h-screen relative z-10">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b" style={{ borderColor: "var(--border-glass)", background: "rgba(10, 14, 26, 0.8)", backdropFilter: "blur(20px)" }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--gradient-hero)" }}>
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Viksarthi</h1>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>Conscious Living Companion</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium" style={{ background: "rgba(34, 197, 94, 0.1)", color: "#22c55e" }}>
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-glow" />
              AMD XDNA NPU Active
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium" style={{ background: "rgba(99, 102, 241, 0.1)", color: "#6366f1" }}>
              <Shield className="w-3 h-3" />
              On-Device AI
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="max-w-7xl mx-auto px-6 pt-6">
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer"
              style={{
                background: activeTab === tab.id ? `${tab.color}15` : "transparent",
                color: activeTab === tab.id ? tab.color : "var(--text-muted)",
                border: activeTab === tab.id ? `1px solid ${tab.color}30` : "1px solid transparent",
              }}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        <AnimatePresence mode="wait">
          {activeTab === "overview" && <OverviewPanel key="overview" />}
          {activeTab === "samuday" && <SamudayPanel key="samuday" />}
          {activeTab === "vitt" && <VittPanel key="vitt" />}
          {activeTab === "samay" && <SamayPanel key="samay" />}
        </AnimatePresence>
      </main>
    </div>
  );
}

// ─── Overview Panel ─────────────────────────────────────────────────────────────
function OverviewPanel() {
  return (
    <motion.div variants={stagger} initial="initial" animate="animate" exit="exit" className="space-y-6">
      {/* Stats Row */}
      <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Today's Spending" value="₹3,790" change="+23% vs avg" changeType="danger" icon={Wallet} accent="var(--accent-vitt)" />
        <StatCard title="Hours Tracked" value="15.7h" change="Well balanced" changeType="success" icon={Clock} accent="var(--accent-samay)" />
        <StatCard title="Community Score" value="4.6★" change="Top 10% local" changeType="success" icon={Users} accent="var(--accent-samuday)" />
      </motion.div>

      {/* AI Insights */}
      <motion.div variants={fadeUp}>
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Cpu className="w-4 h-4" style={{ color: "#8b5cf6" }} />
            <h3 className="text-sm font-semibold">AI Insights from AMD XDNA NPU</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[...aiInsights, ...scheduleInsights.slice(0, 1)].map((insight, i) => (
              <div key={i} className="insight-card">{insight}</div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Quick Panels */}
      <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* VITT Quick */}
        <div className="glass-card card-vitt p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Wallet className="w-4 h-4" style={{ color: "var(--accent-vitt)" }} />
              <h3 className="text-sm font-semibold">VITT – Finance</h3>
            </div>
            <span className="badge badge-vitt">4 Alerts</span>
          </div>
          <div className="space-y-3">
            {transactions.filter(t => t.flagged).slice(0, 2).map((t, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div>
                  <span className="font-medium">{t.merchant}</span>
                  <span className="ml-2" style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>{t.time}</span>
                </div>
                <span className="font-semibold" style={{ color: "var(--accent-danger)" }}>₹{t.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* SAMAY Quick */}
        <div className="glass-card card-samay p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" style={{ color: "var(--accent-samay)" }} />
              <h3 className="text-sm font-semibold">SAMAY – Time</h3>
            </div>
            <span className="badge badge-samay">Today</span>
          </div>
          <div className="space-y-3">
            {timeEntries.slice(0, 3).map((e, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <e.icon className="w-3.5 h-3.5" style={{ color: e.color }} />
                  <span className="font-medium">{e.context}</span>
                </div>
                <span style={{ color: "var(--text-secondary)" }}>{e.duration}</span>
              </div>
            ))}
          </div>
        </div>

        {/* SAMUDAY Quick */}
        <div className="glass-card card-samuday p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" style={{ color: "var(--accent-samuday)" }} />
              <h3 className="text-sm font-semibold">SAMUDAY – Community</h3>
            </div>
            <span className="badge badge-samuday">3 Events</span>
          </div>
          <div className="space-y-3">
            {events.slice(0, 3).map((e, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div>
                  <span className="font-medium">{e.title.slice(0, 25)}…</span>
                </div>
                <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>{e.date}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Block Rules Data ───────────────────────────────────────────────────────────
const defaultBlockRules = [
  { category: "Cafe", icon: Coffee, blocked: true, reason: "Budget exceeded by ₹850" },
  { category: "Food Delivery", icon: ShoppingCart, blocked: true, reason: "Budget exceeded by ₹800" },
  { category: "Groceries", icon: ShoppingCart, blocked: false, reason: "Within budget" },
  { category: "Transport", icon: Car, blocked: false, reason: "Within budget" },
  { category: "Entertainment", icon: Star, blocked: false, reason: "Within budget" },
];

const mockPayments = [
  { merchant: "Starbucks", category: "Cafe", amount: 420, upiId: "starbucks@upi", location: "MG Road", alternative: "The Filter Coffee House (4.6★ verified) has filter coffee for ₹80 — 10 min walk from here.", savingsPerMonth: 1360 },
  { merchant: "Swiggy", category: "Food Delivery", amount: 380, upiId: "swiggy@ybl", location: "Home", alternative: "Farm Fresh Organics (4.3★) delivers groceries in 30 min. Cook dinner tonight and save ₹280.", savingsPerMonth: 2400 },
  { merchant: "Zomato", category: "Food Delivery", amount: 520, upiId: "zomato@paytm", location: "Home", alternative: "Weekend Street Food Festival at Cubbon Park in 2 days — amazing food for half the price!", savingsPerMonth: 2100 },
];

// ─── VITT Panel ─────────────────────────────────────────────────────────────────
function VittPanel() {
  const [blockRules, setBlockRules] = useState(defaultBlockRules);
  const [showSimulation, setShowSimulation] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(mockPayments[0]);

  const toggleBlock = (category: string) => {
    setBlockRules((prev) =>
      prev.map((r) => r.category === category ? { ...r, blocked: !r.blocked } : r)
    );
  };

  const startSimulation = (payment: typeof mockPayments[0]) => {
    setSelectedPayment(payment);
    setShowSimulation(true);
  };

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" exit="exit" className="space-y-6">
      {/* UPI Block Rules */}
      <motion.div variants={fadeUp}>
        <div className="glass-card p-6" style={{ background: "linear-gradient(135deg, rgba(239, 68, 68, 0.06) 0%, rgba(245, 158, 11, 0.04) 100%)", border: "1px solid rgba(239, 68, 68, 0.12)" }}>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Ban className="w-5 h-5" style={{ color: "var(--accent-danger)" }} />
              <h2 className="text-lg font-bold">Proactive UPI Block Rules</h2>
            </div>
            <span className="badge badge-danger">AI-ENFORCED</span>
          </div>
          <p className="text-xs mb-4" style={{ color: "var(--text-secondary)" }}>
            Toggle categories to auto-block UPI payments when you exceed your budget. The AMD NPU evaluates each transaction in real-time.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {blockRules.map((rule, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-xl transition-all duration-300"
                style={{
                  background: rule.blocked ? "rgba(239, 68, 68, 0.08)" : "var(--bg-glass)",
                  border: rule.blocked ? "1px solid rgba(239, 68, 68, 0.2)" : "1px solid var(--border-glass)",
                }}
              >
                <div className="flex items-center gap-2">
                  <rule.icon className="w-4 h-4" style={{ color: rule.blocked ? "var(--accent-danger)" : "var(--text-muted)" }} />
                  <div>
                    <span className="text-sm font-medium">{rule.category}</span>
                    <p className="text-xs" style={{ color: rule.blocked ? "var(--accent-danger)" : "var(--text-muted)" }}>
                      {rule.blocked ? "🔒 Blocked" : "✅ Allowed"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => toggleBlock(rule.category)}
                  className="relative w-11 h-6 rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    background: rule.blocked
                      ? "linear-gradient(90deg, #ef4444, #f97316)"
                      : "rgba(255,255,255,0.1)",
                  }}
                >
                  <div
                    className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300"
                    style={{ left: rule.blocked ? "22px" : "2px" }}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Simulate UPI Payment */}
      <motion.div variants={fadeUp}>
        <div className="glass-card card-vitt p-6">
          <div className="flex items-center gap-2 mb-4">
            <Smartphone className="w-5 h-5" style={{ color: "var(--accent-vitt)" }} />
            <h2 className="text-lg font-bold">Simulate UPI Payment</h2>
          </div>
          <p className="text-xs mb-4" style={{ color: "var(--text-secondary)" }}>
            Click a payment below to see what happens when you try to pay at a blocked merchant. The AI intercepts and suggests a better alternative.
          </p>
          <div className="space-y-3">
            {mockPayments.map((payment, i) => {
              const isBlocked = blockRules.find(r => r.category === payment.category)?.blocked;
              return (
                <button
                  key={i}
                  onClick={() => startSimulation(payment)}
                  className="w-full flex items-center justify-between p-4 rounded-xl transition-all duration-300 cursor-pointer group"
                  style={{
                    background: "var(--bg-glass)",
                    border: "1px solid var(--border-glass)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: isBlocked ? "rgba(239, 68, 68, 0.1)" : "rgba(34, 197, 94, 0.1)" }}>
                      {isBlocked ? <Ban className="w-5 h-5" style={{ color: "var(--accent-danger)" }} /> : <CheckCircle className="w-5 h-5" style={{ color: "var(--accent-success)" }} />}
                    </div>
                    <div className="text-left">
                      <span className="font-semibold text-sm">{payment.merchant}</span>
                      <p className="text-xs" style={{ color: "var(--text-muted)" }}>{payment.upiId} · {payment.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-sm">₹{payment.amount}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" style={{ color: "var(--text-muted)" }} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Budget Progress */}
      <motion.div variants={fadeUp}>
        <div className="glass-card card-vitt p-6">
          <div className="flex items-center gap-2 mb-5">
            <Wallet className="w-5 h-5" style={{ color: "var(--accent-vitt)" }} />
            <h2 className="text-lg font-bold">Weekly Budgets</h2>
          </div>
          <div className="space-y-4">
            {budgets.map((b, i) => {
              const pct = Math.min((b.current_spent / b.weekly_limit) * 100, 100);
              const over = b.current_spent > b.weekly_limit;
              return (
                <motion.div key={i} variants={fadeUp}>
                  <div className="flex justify-between items-center mb-1.5">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <b.icon className="w-3.5 h-3.5" style={{ color: "var(--text-muted)" }} />
                      {b.category}
                    </div>
                    <div className="text-sm">
                      <span className={over ? "font-semibold" : ""} style={{ color: over ? "var(--accent-danger)" : "var(--text-secondary)" }}>
                        ₹{b.current_spent.toLocaleString()}
                      </span>
                      <span style={{ color: "var(--text-muted)" }}> / ₹{b.weekly_limit.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${pct}%`,
                        background: over
                          ? "linear-gradient(90deg, #ef4444, #f97316)"
                          : pct > 80
                            ? "linear-gradient(90deg, #f59e0b, #eab308)"
                            : "linear-gradient(90deg, #22c55e, #10b981)",
                      }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* AI Insights */}
      <motion.div variants={fadeUp}>
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Cpu className="w-4 h-4" style={{ color: "var(--accent-vitt)" }} />
            <h3 className="text-sm font-semibold">AI Spending Insights</h3>
          </div>
          <div className="space-y-2">
            {aiInsights.map((insight, i) => (
              <div key={i} className="insight-card">{insight}</div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Transactions */}
      <motion.div variants={fadeUp}>
        <div className="glass-card card-vitt p-6">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" style={{ color: "var(--accent-vitt)" }} />
            Recent Transactions
          </h3>
          <div className="space-y-3">
            {transactions.map((t, i) => (
              <motion.div key={i} variants={fadeUp} className="flex items-start justify-between p-3 rounded-xl" style={{ background: t.flagged ? "rgba(239, 68, 68, 0.05)" : "transparent", border: t.flagged ? "1px solid rgba(239, 68, 68, 0.1)" : "1px solid transparent" }}>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{t.merchant}</span>
                    {t.flagged && <AlertTriangle className="w-3.5 h-3.5" style={{ color: "var(--accent-danger)" }} />}
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                      <MapPin className="w-3 h-3 inline mr-0.5" />{t.location}
                    </span>
                  </div>
                  {t.ai_advice && (
                    <p className="text-xs mt-1.5" style={{ color: "var(--text-secondary)" }}>💡 {t.ai_advice}</p>
                  )}
                </div>
                <div className="text-right">
                  <span className="font-semibold text-sm" style={{ color: t.flagged ? "var(--accent-danger)" : "var(--text-primary)" }}>₹{t.amount}</span>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>{t.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* UPI Block Modal */}
      <AnimatePresence>
        {showSimulation && (
          <UpiBlockModal
            payment={selectedPayment}
            isBlocked={!!blockRules.find(r => r.category === selectedPayment.category)?.blocked}
            onClose={() => setShowSimulation(false)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── SAMAY Panel ────────────────────────────────────────────────────────────────
function SamayPanel() {
  const totalMins = timeEntries.reduce((sum, e) => {
    const parts = e.duration.split("h ");
    const hrs = parseInt(parts[0]);
    const mins = parseInt(parts[1]?.replace("m", "") || "0");
    return sum + hrs * 60 + mins;
  }, 0);
  const totalHrs = (totalMins / 60).toFixed(1);

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" exit="exit" className="space-y-6">
      {/* Time Breakdown */}
      <motion.div variants={fadeUp}>
        <div className="glass-card card-samay p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" style={{ color: "var(--accent-samay)" }} />
              <h2 className="text-lg font-bold">Today&apos;s Timeline</h2>
            </div>
            <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>{totalHrs} hours tracked</span>
          </div>
          <div className="space-y-4">
            {timeEntries.map((e, i) => (
              <motion.div key={i} variants={fadeUp} className="flex items-start gap-4 p-3 rounded-xl" style={{ background: "var(--bg-glass)", border: "1px solid var(--border-glass)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${e.color}15` }}>
                  <e.icon className="w-5 h-5" style={{ color: e.color }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm">{e.context}</span>
                    <span className="text-sm font-medium" style={{ color: e.color }}>{e.duration}</span>
                  </div>
                  {e.suggestion && (
                    <p className="text-xs mt-1.5" style={{ color: "var(--text-secondary)" }}>💡 {e.suggestion}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Schedule Insights */}
      <motion.div variants={fadeUp}>
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Cpu className="w-4 h-4" style={{ color: "var(--accent-samay)" }} />
            <h3 className="text-sm font-semibold">AI Schedule Optimization</h3>
          </div>
          <div className="space-y-2">
            {scheduleInsights.map((tip, i) => (
              <div key={i} className="insight-card">{tip}</div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── SAMUDAY Panel ──────────────────────────────────────────────────────────────
function SamudayPanel() {
  return (
    <motion.div variants={stagger} initial="initial" animate="animate" exit="exit" className="space-y-6">
      {/* AI Recommendation */}
      <motion.div variants={fadeUp}>
        <div className="glass-card p-5" style={{ background: "linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(34, 197, 94, 0.04) 100%)", border: "1px solid rgba(16, 185, 129, 0.15)" }}>
          <div className="flex items-center gap-2 mb-2">
            <Cpu className="w-4 h-4" style={{ color: "var(--accent-samuday)" }} />
            <h3 className="text-sm font-semibold">AI Community Recommendation</h3>
          </div>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            🎯 This weekend, check out &quot;Weekend Street Food Festival&quot; at Cubbon Park. Afterwards, try Masala Library (4.8★ verified) nearby!
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Businesses */}
        <motion.div variants={fadeUp}>
          <div className="glass-card card-samuday p-6">
            <div className="flex items-center gap-2 mb-5">
              <Star className="w-5 h-5" style={{ color: "var(--accent-samuday)" }} />
              <h2 className="text-lg font-bold">Top Local Businesses</h2>
            </div>
            <div className="space-y-3">
              {businesses.map((b, i) => (
                <motion.div key={i} variants={fadeUp} className="flex items-center justify-between p-3 rounded-xl" style={{ background: "var(--bg-glass)", border: "1px solid var(--border-glass)" }}>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{b.name}</span>
                      {b.verified && <CheckCircle className="w-3.5 h-3.5" style={{ color: "var(--accent-samuday)" }} />}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5 text-xs" style={{ color: "var(--text-muted)" }}>
                      <span>{b.category}</span>
                      <span>·</span>
                      <MapPin className="w-3 h-3 inline" /> {b.location}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-semibold">{b.rating}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Local Events */}
        <motion.div variants={fadeUp}>
          <div className="glass-card card-samuday p-6">
            <div className="flex items-center gap-2 mb-5">
              <Calendar className="w-5 h-5" style={{ color: "var(--accent-samuday)" }} />
              <h2 className="text-lg font-bold">Upcoming Events</h2>
            </div>
            <div className="space-y-3">
              {events.map((e, i) => (
                <motion.div key={i} variants={fadeUp} className="p-4 rounded-xl" style={{ background: "var(--bg-glass)", border: "1px solid var(--border-glass)" }}>
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-sm">{e.title}</h4>
                    <span className="badge badge-samuday">{e.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs" style={{ color: "var(--text-muted)" }}>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{e.location}</span>
                    <span>Source: {e.source}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

// ─── UPI Block Modal ────────────────────────────────────────────────────────────
function UpiBlockModal({ payment, isBlocked, onClose }: {
  payment: typeof mockPayments[0];
  isBlocked: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState<"processing" | "result">("processing");

  useEffect(() => {
    const timer = setTimeout(() => setStep("result"), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: "rgba(0, 0, 0, 0.7)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait">
          {step === "processing" ? (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="rounded-2xl p-8 text-center"
              style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-glass)" }}
            >
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center" style={{ background: "rgba(99, 102, 241, 0.15)" }}>
                <Loader2 className="w-8 h-8 animate-spin" style={{ color: "#6366f1" }} />
              </div>
              <h3 className="text-xl font-bold mb-2">Processing UPI Payment</h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                Paying <strong>₹{payment.amount}</strong> to <strong>{payment.merchant}</strong>
              </p>
              <p className="text-xs mt-2" style={{ color: "var(--text-muted)" }}>{payment.upiId}</p>
              <div className="mt-4 flex items-center justify-center gap-2 text-xs" style={{ color: "#6366f1" }}>
                <Cpu className="w-3 h-3" />
                AMD XDNA NPU evaluating transaction...
              </div>
            </motion.div>
          ) : isBlocked ? (
            <motion.div
              key="blocked"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="rounded-2xl overflow-hidden"
              style={{ background: "var(--bg-secondary)", border: "1px solid rgba(239, 68, 68, 0.3)" }}
            >
              {/* Blocked Header */}
              <div className="p-6 text-center" style={{ background: "linear-gradient(135deg, rgba(239, 68, 68, 0.15) 0%, rgba(249, 115, 22, 0.1) 100%)" }}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.1 }}
                  className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(239, 68, 68, 0.2)", border: "2px solid rgba(239, 68, 68, 0.4)" }}
                >
                  <Ban className="w-10 h-10" style={{ color: "#ef4444" }} />
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-xl font-bold mb-1"
                  style={{ color: "#ef4444" }}
                >
                  Payment Blocked
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  ₹{payment.amount} to {payment.merchant} was prevented by your budget rule.
                </motion.p>
              </div>

              {/* Why Blocked */}
              <div className="p-5">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="p-3 rounded-xl mb-4"
                  style={{ background: "rgba(239, 68, 68, 0.06)", border: "1px solid rgba(239, 68, 68, 0.12)" }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <ShieldCheck className="w-4 h-4" style={{ color: "var(--accent-danger)" }} />
                    <span className="text-xs font-semibold" style={{ color: "var(--accent-danger)" }}>WHY BLOCKED</span>
                  </div>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    Your <strong>{payment.category}</strong> budget is exceeded. You set a rule to block UPI payments in this category when over limit.
                  </p>
                </motion.div>

                {/* AI Alternative */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 }}
                  className="p-4 rounded-xl mb-4"
                  style={{ background: "linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(34, 197, 94, 0.04) 100%)", border: "1px solid rgba(16, 185, 129, 0.15)" }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="w-4 h-4" style={{ color: "var(--accent-samuday)" }} />
                    <span className="text-xs font-semibold" style={{ color: "var(--accent-samuday)" }}>SMARTER ALTERNATIVE (via SAMUDAY)</span>
                  </div>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    {payment.alternative}
                  </p>
                  <div className="mt-2 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" style={{ color: "var(--accent-success)" }} />
                    <span className="text-xs font-semibold" style={{ color: "var(--accent-success)" }}>Potential savings: ₹{payment.savingsPerMonth.toLocaleString()}/month</span>
                  </div>
                </motion.div>

                {/* Actions */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.65 }}
                  className="flex gap-3"
                >
                  <button
                    onClick={onClose}
                    className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer"
                    style={{ background: "rgba(34, 197, 94, 0.15)", color: "#22c55e", border: "1px solid rgba(34, 197, 94, 0.3)" }}
                  >
                    ✅ Accept & Save
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 py-3 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer"
                    style={{ background: "var(--bg-glass)", color: "var(--text-muted)", border: "1px solid var(--border-glass)" }}
                  >
                    Override (Pay Anyway)
                  </button>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="allowed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="rounded-2xl p-8 text-center"
              style={{ background: "var(--bg-secondary)", border: "1px solid rgba(34, 197, 94, 0.3)" }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.1 }}
                className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{ background: "rgba(34, 197, 94, 0.15)", border: "2px solid rgba(34, 197, 94, 0.3)" }}
              >
                <CheckCircle className="w-10 h-10" style={{ color: "#22c55e" }} />
              </motion.div>
              <h3 className="text-xl font-bold mb-1" style={{ color: "#22c55e" }}>Payment Approved</h3>
              <p className="text-sm mb-1" style={{ color: "var(--text-secondary)" }}>
                ₹{payment.amount} to {payment.merchant} — within budget.
              </p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>{payment.upiId}</p>
              <button
                onClick={onClose}
                className="mt-5 px-6 py-2.5 rounded-xl text-sm font-medium cursor-pointer"
                style={{ background: "var(--bg-glass)", border: "1px solid var(--border-glass)", color: "var(--text-secondary)" }}
              >
                Done
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

// ─── Stat Card Component ────────────────────────────────────────────────────────
function StatCard({ title, value, change, changeType, icon: Icon, accent }: {
  title: string; value: string; change: string; changeType: "danger" | "success";
  icon: React.ElementType; accent: string;
}) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>{title}</span>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${accent}15` }}>
          <Icon className="w-4 h-4" style={{ color: accent }} />
        </div>
      </div>
      <div className="stat-value" style={{ color: "var(--text-primary)" }}>{value}</div>
      <div className="flex items-center gap-1 mt-2">
        {changeType === "danger" ? (
          <AlertTriangle className="w-3 h-3" style={{ color: "var(--accent-danger)" }} />
        ) : (
          <CheckCircle className="w-3 h-3" style={{ color: "var(--accent-success)" }} />
        )}
        <span className="text-xs font-medium" style={{ color: changeType === "danger" ? "var(--accent-danger)" : "var(--accent-success)" }}>
          {change}
        </span>
      </div>
    </div>
  );
}
