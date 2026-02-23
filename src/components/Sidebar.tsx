"use client";

import { Icon } from "@iconify/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, APP_NAME } from "@/constants";
import ThemeToggle from "./ThemeToggle";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen bg-white dark:bg-slate-900 border-r border-[#e8ecf0] dark:border-slate-800 fixed left-0 top-0 z-50 p-6 transition-colors duration-300">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-[#003366] rounded-xl flex items-center justify-center shadow-md">
          <Icon
            icon="solar:wallet-money-bold"
            className="text-white text-2xl"
          />
        </div>
        <h1 className="text-xl font-black text-[#003366] dark:text-white uppercase tracking-tight">
          {APP_NAME}
        </h1>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 ${
                isActive
                  ? "bg-[#003366] text-white shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:bg-[#eaedf2] dark:hover:bg-slate-800 hover:text-[#003366] dark:hover:text-slate-200"
              }`}
            >
              <Icon icon={item.icon} className="text-xl" />
              <span className="font-bold text-[14px]">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer: Theme Toggle + User */}
      <div className="mt-auto space-y-4">
        <ThemeToggle />

        <div className="pt-4 border-t border-[#e8ecf0] dark:border-slate-800">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 bg-[#003366] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm">
              DA
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-[14px] font-bold text-[#003366] dark:text-white truncate">
                Damola
              </h4>
              <p className="text-[10px] text-slate-400 truncate">
                bpayexu9...ju98
              </p>
            </div>
            <Icon
              icon="solar:settings-linear"
              className="text-slate-400 text-xl cursor-pointer hover:text-[#003366] dark:hover:text-slate-200 transition-colors"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
