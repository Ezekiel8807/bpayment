"use client";

import { useState } from "react";
import AssetList from "./AssetList";

const TABS = ["Your Assets", "Recent Transactions"] as const;

export default function AssetTabs() {
  const [active, setActive] = useState<string>(TABS[0]);

  return (
    <div>
      {/* Tab Headers */}
      <div className="flex mt-7 mx-4 border-b border-[#e2e8f0] dark:border-slate-700">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`flex-1 py-3 text-[14px] transition-colors ${
              active === tab
                ? "font-bold text-[#003366] dark:text-white border-b-[3px] border-[#003366] dark:border-white"
                : "font-semibold text-slate-400 hover:text-[#003366] dark:hover:text-slate-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="px-4 mt-4">
        {active === "Your Assets" && <AssetList />}
        {active === "Recent Transactions" && (
          <p className="text-center text-[13px] text-slate-400 py-8">
            No recent transactions yet.
          </p>
        )}
      </div>
    </div>
  );
}
