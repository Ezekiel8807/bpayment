"use client";

import { Icon } from "@iconify/react";
import { useRouter } from "next/navigation";

interface ScannerHeaderProps {
  title?: string;
}

export default function ScannerHeader({
  title = "Scan QR Code",
}: ScannerHeaderProps) {
  const router = useRouter();

  return (
    <div className="flex items-center justify-between px-5 pt-6 pb-4">
      <button
        onClick={() => router.push("/")}
        className="w-9 h-9 flex items-center justify-center rounded-full bg-white/90 dark:bg-slate-800 shadow-sm hover:bg-white transition-colors"
        aria-label="Close"
      >
        <Icon
          icon="solar:close-circle-bold"
          className="text-xl text-[#003366] dark:text-white"
        />
      </button>

      <h1 className="text-[16px] font-bold text-[#1a1c1e] dark:text-white">
        {title}
      </h1>

      <button
        className="w-9 h-9 flex items-center justify-center rounded-full bg-white/90 dark:bg-slate-800 shadow-sm hover:bg-white transition-colors"
        aria-label="Toggle flashlight"
      >
        <Icon
          icon="solar:flashlight-on-linear"
          className="text-xl text-[#003366] dark:text-white"
        />
      </button>
    </div>
  );
}
