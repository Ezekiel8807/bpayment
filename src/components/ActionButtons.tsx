"use client";

import { Icon } from "@iconify/react";
import { useRouter } from "next/navigation";

export default function ActionButtons() {
  const router = useRouter();

  return (
    <div className="px-4 mt-4 flex flex-col gap-3">
      {/* Two buttons side by side */}
      <div className="grid grid-cols-2 gap-3">
        <button
          id="send-payment-btn"
          className="flex items-center justify-center gap-2 bg-white dark:bg-slate-800 py-[14px] rounded-2xl font-bold text-[#003366] dark:text-slate-200 text-[13px] border border-[#d8dde5] dark:border-slate-700 hover:bg-[#eaedf2] transition-all"
        >
          <Icon icon="solar:plain-2-bold" className="text-lg -rotate-45" />
          Send Payment
        </button>

        <button
          id="scan-qr-btn"
          onClick={() => router.push("/scan")}
          className="flex items-center justify-center gap-2 bg-[#003366] py-[14px] rounded-2xl font-bold text-white text-[13px] hover:bg-[#002b55] transition-all"
        >
          <Icon icon="solar:qr-code-bold" className="text-lg" />
          Scan QR
        </button>
      </div>

      {/* Full-width fund wallet button */}
      <button
        id="fund-wallet-btn"
        className="w-full bg-[#003366] py-[14px] rounded-2xl font-bold text-white text-[13px] hover:bg-[#002b55] transition-all"
      >
        Fund wallet
      </button>
    </div>
  );
}
