"use client";

import { Icon } from "@iconify/react";
import PageWrapper from "@/components/PageWrapper";

const transactions = [
  {
    id: 1,
    type: "Send",
    asset: "USDT",
    amount: "-250.00",
    date: "Feb 22, 2026",
    icon: "solar:plain-2-bold",
    color: "text-red-500",
    bg: "bg-red-50 dark:bg-red-900/20",
  },
  {
    id: 2,
    type: "Receive",
    asset: "BTC",
    amount: "+0.005",
    date: "Feb 21, 2026",
    icon: "solar:arrow-down-linear",
    color: "text-green-500",
    bg: "bg-green-50 dark:bg-green-900/20",
  },
  {
    id: 3,
    type: "Swap",
    asset: "BNB → USDC",
    amount: "+850.00",
    date: "Feb 20, 2026",
    icon: "solar:refresh-linear",
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-900/20",
  },
  {
    id: 4,
    type: "Send",
    asset: "USDC",
    amount: "-100.00",
    date: "Feb 19, 2026",
    icon: "solar:plain-2-bold",
    color: "text-red-500",
    bg: "bg-red-50 dark:bg-red-900/20",
  },
  {
    id: 5,
    type: "Receive",
    asset: "USDT",
    amount: "+500.00",
    date: "Feb 18, 2026",
    icon: "solar:arrow-down-linear",
    color: "text-green-500",
    bg: "bg-green-50 dark:bg-green-900/20",
  },
];

const FILTERS = ["All", "Sent", "Received", "Swaps"];

export default function ActivitiesPage() {
  return (
    <PageWrapper>
      {/* Page Header */}
      <div className="px-4 mt-8">
        <h1 className="text-2xl font-black text-[#003366] dark:text-white">
          Activities
        </h1>
        <p className="text-[12px] text-slate-400 mt-1">
          Your recent transactions
        </p>
      </div>

      {/* Filter Pills */}
      <div className="flex gap-2 px-4 mt-5 overflow-x-auto pb-1">
        {FILTERS.map((f, i) => (
          <button
            key={f}
            className={`px-4 py-1.5 rounded-full text-[12px] font-bold whitespace-nowrap transition-all ${
              i === 0
                ? "bg-[#003366] text-white"
                : "bg-[#eaedf2] dark:bg-slate-800 text-slate-500 border border-[#d1d5db] dark:border-slate-700"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Transaction List */}
      <div className="px-4 mt-5 flex flex-col gap-2.5">
        {transactions.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between px-4 py-3.5 bg-white dark:bg-slate-800/40 rounded-2xl border border-[#e8ecf2] dark:border-slate-700 cursor-pointer hover:shadow-sm transition-all"
          >
            <div className="flex items-center gap-3">
              <div className={`${tx.bg} p-2.5 rounded-xl`}>
                <Icon
                  icon={tx.icon}
                  className={`text-xl ${tx.color} ${tx.type === "Send" ? "-rotate-45" : ""}`}
                />
              </div>
              <div>
                <h4 className="text-[14px] font-bold text-[#003366] dark:text-white leading-tight">
                  {tx.type}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">{tx.asset}</p>
              </div>
            </div>
            <div className="text-right">
              <h4
                className={`text-[14px] font-bold leading-tight ${tx.amount.startsWith("+") ? "text-green-500" : "text-red-500"}`}
              >
                {tx.amount}
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">{tx.date}</p>
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}
