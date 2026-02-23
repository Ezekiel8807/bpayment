"use client";

import { Icon } from "@iconify/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/constants";

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-[#f1f5f9] flex justify-around items-end pb-8 pt-3 md:hidden z-50 transition-colors duration-300">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1.5 cursor-pointer transition-colors ${
              isActive
                ? "text-[#0052b4]"
                : "text-slate-400 hover:text-[#0052b4]"
            }`}
          >
            <span className="text-[12px] font-bold">{item.name}</span>
            <Icon icon={item.icon} className="text-2xl" />
          </Link>
        );
      })}
    </nav>
  );
}
