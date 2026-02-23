export const APP_NAME = "bpayment";

export const NAV_ITEMS = [
  { name: "Home", icon: "solar:home-2-bold", href: "/" },
  { name: "Activities", icon: "solar:history-bold", href: "/activities" },
  { name: "Bonuses", icon: "solar:chart-2-bold", href: "/bonuses" },
  { name: "Account", icon: "solar:hamburger-menu-bold", href: "/account" },
];

export const SUPPORTED_CRYPTO = [
  {
    name: "USDT",
    sub: "Tether",
    icon: "cryptocurrency-color:usdt",
    iconBg: "bg-teal-50 dark:bg-teal-900/20",
  },
  {
    name: "BTC",
    sub: "Bitcoin",
    icon: "logos:bitcoin",
    iconBg: "bg-orange-50 dark:bg-orange-900/20",
  },
  {
    name: "BNB Smart Chain",
    sub: "Tether",
    icon: "cryptocurrency-color:bnb",
    iconBg: "bg-yellow-50 dark:bg-yellow-900/20",
  },
  {
    name: "USDC",
    sub: "USD",
    icon: "cryptocurrency-color:usdc",
    iconBg: "bg-blue-50 dark:bg-blue-900/20",
  },
];

export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || "https://api.bpayment.com",
  TIMEOUT: 5000,
};
