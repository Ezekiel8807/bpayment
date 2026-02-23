"use client";

import { Icon } from "@iconify/react";

interface ScanActionButtonProps {
  icon: string;
  label: string;
  onClick?: () => void;
}

function ScanActionButton({ icon, label, onClick }: ScanActionButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-2 group"
    >
      <div className="w-14 h-14 rounded-full bg-[#003366] dark:bg-slate-700 flex items-center justify-center shadow-md group-hover:bg-[#002b55] dark:group-hover:bg-slate-600 transition-colors">
        <Icon icon={icon} className="text-white text-2xl" />
      </div>
      <span className="text-[12px] font-semibold text-[#1a1c1e] dark:text-slate-300">
        {label}
      </span>
    </button>
  );
}

export default function ScannerActions() {
  const actions = [
    { icon: "solar:gallery-bold", label: "Photos" },
    { icon: "solar:keyboard-bold", label: "Enter Code" },
    { icon: "solar:qr-code-bold", label: "My QR Code" },
  ];

  return (
    <div className="pb-12 pt-4 px-8">
      <div className="flex justify-around items-end">
        {actions.map((action) => (
          <ScanActionButton key={action.label} {...action} />
        ))}
      </div>
    </div>
  );
}
