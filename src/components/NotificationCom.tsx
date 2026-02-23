"use client";

import { Icon } from "@iconify/react";

export default function NotificationCom() {
  return (
    <header className="mx-4 mt-5 flex justify-between items-center bg-[#eaedf2] dark:bg-slate-800 p-3 rounded-2xl border border-[#d8dde5] dark:border-slate-700 transition-colors duration-300">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 bg-[#003366] rounded-full flex items-center justify-center text-white font-bold text-sm">
          DA
        </div>
        <div>
          <h2 className="text-[15px] font-black text-[#003366] dark:text-white leading-tight">
            Hi, Damola
          </h2>
          <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
            <span>bpayexu9...ju98</span>
            <Icon
              icon="solar:copy-linear"
              className="cursor-pointer hover:text-[#003366] transition-colors text-[13px]"
            />
          </div>
        </div>
      </div>
      <div className="bg-[#d4d8e0] dark:bg-slate-700 p-2.5 rounded-full cursor-pointer hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
        <Icon
          icon="solar:bell-bold"
          className="text-[#003366] dark:text-slate-300 text-xl"
        />
      </div>
    </header>
  );
}
