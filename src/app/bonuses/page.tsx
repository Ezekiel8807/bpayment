"use client";

import { Icon } from "@iconify/react";
import PageWrapper from "@/components/PageWrapper";

const bonuses = [
  {
    id: 1,
    title: "Welcome Bonus",
    description: "Complete your first transaction",
    reward: "+$10.00",
    status: "Claimed",
    icon: "solar:gift-bold",
    bg: "bg-purple-50 dark:bg-purple-900/20",
    iconColor: "text-purple-500",
  },
  {
    id: 2,
    title: "Referral Reward",
    description: "Invite a friend and earn",
    reward: "+$25.00",
    status: "Pending",
    icon: "solar:users-group-rounded-bold",
    bg: "bg-blue-50 dark:bg-blue-900/20",
    iconColor: "text-blue-500",
  },
  {
    id: 3,
    title: "Volume Bonus",
    description: "Trade over $1,000 in a month",
    reward: "+$50.00",
    status: "In Progress",
    icon: "solar:chart-bold",
    bg: "bg-green-50 dark:bg-green-900/20",
    iconColor: "text-green-500",
  },
  {
    id: 4,
    title: "Loyalty Reward",
    description: "Active for 6+ months",
    reward: "+$100.00",
    status: "Locked",
    icon: "solar:star-bold",
    bg: "bg-yellow-50 dark:bg-yellow-900/20",
    iconColor: "text-yellow-500",
  },
];

const statusStyle: Record<string, string> = {
  Claimed:
    "text-green-600 bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800",
  Pending:
    "text-blue-600 bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800",
  "In Progress":
    "text-orange-500 bg-orange-50 dark:bg-orange-900/30 border-orange-200 dark:border-orange-800",
  Locked:
    "text-slate-400 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700",
};

export default function BonusesPage() {
  return (
    <PageWrapper>
      {/* Page Header */}
      <div className="px-4 mt-8">
        <h1 className="text-2xl font-black text-[#003366] dark:text-white">
          Bonuses
        </h1>
        <p className="text-[12px] text-slate-400 mt-1">
          Your rewards and achievements
        </p>
      </div>

      {/* Summary Card */}
      <div className="mx-4 mt-5 p-5 bg-[#003366] rounded-2xl text-white shadow-md">
        <p className="text-[11px] uppercase tracking-wider opacity-70 font-semibold">
          Total Earned
        </p>
        <h2 className="text-3xl font-black mt-1">$35.00</h2>
        <div className="flex items-center gap-2 mt-4">
          <Icon icon="solar:gift-bold" className="text-yellow-400 text-lg" />
          <span className="text-[12px] font-semibold opacity-80">
            3 bonuses available
          </span>
        </div>
      </div>

      {/* Bonus List */}
      <div className="px-4 mt-5 flex flex-col gap-2.5">
        {bonuses.map((bonus) => (
          <div
            key={bonus.id}
            className="flex items-center justify-between px-4 py-3.5 bg-white dark:bg-slate-800/40 rounded-2xl border border-[#e8ecf2] dark:border-slate-700 cursor-pointer hover:shadow-sm transition-all"
          >
            <div className="flex items-center gap-3">
              <div className={`${bonus.bg} p-2.5 rounded-xl`}>
                <Icon
                  icon={bonus.icon}
                  className={`text-xl ${bonus.iconColor}`}
                />
              </div>
              <div>
                <h4 className="text-[14px] font-bold text-[#003366] dark:text-white leading-tight">
                  {bonus.title}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {bonus.description}
                </p>
              </div>
            </div>
            <div className="text-right flex flex-col items-end gap-1">
              <h4 className="text-[14px] font-bold text-green-500 leading-tight">
                {bonus.reward}
              </h4>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusStyle[bonus.status]}`}
              >
                {bonus.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}
