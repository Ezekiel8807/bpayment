"use client";

import { Icon } from "@iconify/react";
import { formatCurrency } from "@/utils/formatters";

interface AssetCardProps {
  name: string;
  sub: string;
  icon: string;
  iconBg: string;
  amount?: number;
  valueUSD?: number;
}

export default function AssetCard({
  name,
  sub,
  icon,
  iconBg,
  amount = 2450.5,
  valueUSD = 10687,
}: AssetCardProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3.5 bg-white dark:bg-slate-800/40 rounded-2xl border border-[#e8ecf2] dark:border-slate-700 cursor-pointer hover:border-[#003366]/20 hover:shadow-sm transition-all">
      <div className="flex items-center gap-3">
        <div className={`${iconBg} p-2 rounded-xl`}>
          <Icon icon={icon} className="text-2xl" />
        </div>
        <div>
          <h4 className="text-[14px] font-bold text-[#003366] dark:text-white leading-tight">
            {name}
          </h4>
          <p className="text-[11px] text-slate-400 mt-0.5">{sub}</p>
        </div>
      </div>
      <div className="text-right">
        <h4 className="text-[14px] font-bold text-[#003366] dark:text-white leading-tight">
          {amount.toLocaleString()}
        </h4>
        <p className="text-[11px] text-slate-400 mt-0.5">
          {formatCurrency(valueUSD)}
        </p>
      </div>
    </div>
  );
}
