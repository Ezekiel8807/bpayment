"use client";

import { Icon } from "@iconify/react";
import { formatCurrency } from "@/utils/formatters";

export default function Account() {
  return (
    <div className="max-w-xl mx-auto pt-6 px-4 transition-colors duration-300">
      <section className="p-6 bg-[#003366] dark:bg-slate-800 rounded-3xl text-white relative overflow-hidden shadow-lg border border-white/10">
        <div className="flex justify-between items-start">
          <p className="text-[10px] uppercase tracking-wider opacity-80 font-semibold">
            TOTAL BALANCE
          </p>
          <div className="p-1 px-2 cursor-pointer hover:bg-white/10 rounded-md transition-colors">
            <Icon
              icon="solar:eye-closed-linear"
              className="text-lg opacity-80"
            />
          </div>
        </div>
        <div className="mt-4 flex justify-between items-center">
          <h1 className="text-4xl font-bold tracking-tight">
            {formatCurrency(10687.34)}
          </h1>
          <span className="text-xs font-bold opacity-60">USD</span>
        </div>
        <div className="mt-6 flex items-center gap-2 bg-[#1c4775] dark:bg-primary/20 w-fit px-3 py-1.5 rounded-lg">
          <Icon
            icon="solar:electric-refraction-bold"
            className="text-yellow-400 text-sm"
          />
          <span className="text-[11px] font-bold">$0.00</span>
        </div>
      </section>
    </div>
  );
}
