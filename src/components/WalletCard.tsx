"use client";

import { Icon } from "@iconify/react";
import { useState } from "react";
import { formatCurrency } from "@/utils/formatters";

interface WalletCardProps {
  balance?: number;
  bonusBalance?: number;
  currency?: string;
}

export default function WalletCard({
  balance = 10687.34,
  bonusBalance = 0,
  currency = "USD",
}: WalletCardProps) {
  const [visible, setVisible] = useState(true);

  return (
    <section className="mx-4 mt-4 p-6 bg-[#003366] dark:bg-slate-800 rounded-3xl text-white shadow-md overflow-hidden relative">
      <div className="flex justify-between items-start">
        <p className="text-[10px] uppercase tracking-widest opacity-70 font-semibold">
          Total Balance
        </p>
        <button
          onClick={() => setVisible((v) => !v)}
          className="cursor-pointer hover:opacity-70 transition-opacity p-1"
          aria-label={visible ? "Hide balance" : "Show balance"}
        >
          <Icon
            icon={visible ? "solar:eye-closed-linear" : "solar:eye-linear"}
            className="text-[18px] opacity-70"
          />
        </button>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <h1 className="text-[36px] font-black tracking-tight leading-none transition-all duration-300">
          {visible ? formatCurrency(balance) : "••••••"}
        </h1>
        <span className="text-[12px] font-bold opacity-60 self-end mb-1">
          {currency}
        </span>
      </div>

      <div className="mt-5 flex items-center gap-2 bg-white/10 w-fit px-3 py-1.5 rounded-xl">
        <Icon icon="solar:bolt-bold" className="text-yellow-400 text-sm" />
        <span className="text-[12px] font-bold">
          {visible ? formatCurrency(bonusBalance) : "••••"}
        </span>
      </div>
    </section>
  );
}
