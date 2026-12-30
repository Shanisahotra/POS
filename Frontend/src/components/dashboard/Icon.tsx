import type { ReactNode } from "react";

export type IconName =
  | "grid"
  | "pos"
  | "box"
  | "cart"
  | "receipt"
  | "stock"
  | "people"
  | "money"
  | "bank"
  | "chart"
  | "plus"
  | "logout"
  | "menu"
  | "wallet"
  | "bars";

const iconPaths: Record<IconName, ReactNode> = {
  grid: <><rect x="3.5" y="3.5" width="7" height="7" rx="1" /><rect x="13.5" y="3.5" width="7" height="7" rx="1" /><rect x="3.5" y="13.5" width="7" height="7" rx="1" /><rect x="13.5" y="13.5" width="7" height="7" rx="1" /></>,
  pos: <><path d="M4 6h16l-1 13H5L4 6Z" /><path d="M8 6a4 4 0 0 1 8 0M9 10v.5m6-.5v.5" /></>,
  box: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="m4.5 7.7 7.5 4.2 7.5-4.2M12 12v8.5" /></>,
  cart: <><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.5L21 8H6" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></>,
  receipt: <><path d="M6 3.5h12v17l-3-1.8-3 1.8-3-1.8-3 1.8v-17Z" /><path d="M9 8h6m-6 4h6" /></>,
  stock: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  people: <><circle cx="9" cy="8" r="3" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0m1-8a3 3 0 1 0 0-6m1.5 8a5 5 0 0 1 4 5" /></>,
  money: <><path d="M12 2.8v18.4M17 6.5c-.7-1.6-2.4-2.5-5-2.5-2.8 0-4.5 1.4-4.5 3.4 0 5.1 9.5 2.1 9.5 7.2 0 2.1-1.9 3.5-5 3.5-2.4 0-4.3-.9-5.2-2.6" /></>,
  bank: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 9h18m-13 5h4" /></>,
  chart: <><path d="M4 20V4m0 16h17" /><path d="m7 15 4-4 3 2 5-6" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  logout: <><path d="M10 5H5v14h5m4-3 4-4-4-4m4 4H9" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  wallet: <><rect x="3" y="5" width="18" height="15" rx="2" /><path d="M3 9h18m-5 5h2" /></>,
  bars: <><path d="M5 19V9m5 10V5m5 14v-7m5 7V7" /></>,
};

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}
