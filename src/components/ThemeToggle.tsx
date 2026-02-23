"use client";

import { useTheme } from "@/context/ThemeContext";
import { Icon } from "@iconify/react";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-300 flex items-center justify-center gap-2"
      aria-label="Toggle Theme"
    >
      <Icon
        icon={theme === "light" ? "solar:moon-bold" : "solar:sun-bold"}
        className="text-xl"
      />
      <span className="text-xs font-semibold md:hidden lg:inline">
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </span>
    </button>
  );
}
