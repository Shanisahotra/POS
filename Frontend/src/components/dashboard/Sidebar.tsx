"use client";

import { useState } from "react";
import { Icon, type IconName } from "./Icon";

type NavigationLink = {
  label: string;
  icon: IconName;
  children?: string[];
};

const navigation: { title: string; links: NavigationLink[] }[] = [
  {
    title: "WORKSPACE",
    links: [
      { label: "Dashboard", icon: "grid" },
      { label: "Point of Sale", icon: "pos" },
    ],
  },
  {
    title: "INVENTORY & SALES",
    links: [
      { label: "Products", icon: "box", children: ["Add Product", "Product List", "Active Products", "Inactive Products"] },
      { label: "Purchases", icon: "cart", children: ["New Purchase", "Purchase List"] },
      { label: "Sales", icon: "receipt", children: ["New Sale", "Sales List"] },
      { label: "Stock", icon: "stock", children: ["Stock Overview", "Stock Adjustments"] },
    ],
  },
  {
    title: "FINANCE & ACCOUNTS",
    links: [
      { label: "Parties", icon: "people", children: ["Customers", "Suppliers"] },
      { label: "Expenses", icon: "money", children: ["Expense List", "Add Expense"] },
      { label: "Cash & Bank", icon: "bank", children: ["Accounts", "Transactions"] },
      { label: "Reports", icon: "chart", children: ["Sales Report", "Inventory Report"] },
    ],
  },
];

type SidebarProps = {
  expanded: boolean;
  onNavigate: (destination: string) => void;
};

export function Sidebar({ expanded, onNavigate }: SidebarProps) {
  const [openMenus, setOpenMenus] = useState<string[]>(["Products"]);

  function toggleMenu(label: string) {
    setOpenMenus((current) =>
      current.includes(label)
        ? current.filter((item) => item !== label)
        : [...current, label],
    );
  }

  return (
    <aside
      className={`${expanded ? "w-[153px]" : "w-[56px]"} hidden shrink-0 flex-col border-r border-[#263c57] bg-[#142943] text-white transition-[width] duration-200 md:flex`}
    >
      <div className={`flex h-[58px] items-center border-b border-white/10 ${expanded ? "gap-2 px-[15px]" : "justify-center px-2"}`}>
        <div className="grid h-[29px] w-[29px] shrink-0 place-items-center rounded-[8px] bg-white text-[#24519a]">
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
            <path d="M16 27V12m0 7-7-5m7 8 8-6m-8-5 5-5M12 27h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M16 8c-2-3 1-5 2-3 1 1 0 2-2 3ZM9 12c-3-1-3-4-1-4 2 0 2 2 1 4Zm12 2c1-3 4-3 4-1 0 2-2 2-4 1ZM8 20c-3-1-2-4 0-3 2 0 2 2 0 3Zm14 4c2-2 4 0 3 1-1 2-3 1-3-1Z" fill="currentColor" />
          </svg>
        </div>
        {expanded && (
          <div className="min-w-0 leading-none">
            <div className="whitespace-nowrap text-[11px] font-bold tracking-[-.15px]">Rootline POS</div>
            <div className="mt-[5px] whitespace-nowrap text-[7px] font-bold tracking-[1.4px] text-[#72b5ff]">BUSINESS SUITE</div>
          </div>
        )}
      </div>

      <nav aria-label="Main navigation" className={`min-h-0 flex-1 overflow-y-auto pb-2 ${expanded ? "px-[9px]" : "px-1"}`}>
        {navigation.map((section) => (
          <div key={section.title} className="mt-[10px]">
            {expanded && <p className="mb-[6px] ml-[7px] text-[8px] font-bold tracking-[.65px] text-[#75b9ff]">{section.title}</p>}
            {section.links.map((link) => {
              const isOpen = openMenus.includes(link.label);
              const isActive = link.label === "Dashboard";

              return (
                <div key={link.label}>
                  <button
                    type="button"
                    aria-expanded={link.children ? isOpen : undefined}
                    onClick={() => link.children ? toggleMenu(link.label) : onNavigate(link.label)}
                    title={!expanded ? link.label : undefined}
                    className={`mb-[2px] flex h-[29px] w-full items-center rounded-[6px] text-left text-[9px] font-semibold transition-colors ${expanded ? "gap-[7px] px-[8px]" : "justify-center px-1"} ${isActive ? "border border-[#377de4] bg-[#285cc2] shadow-[0_2px_5px_rgba(0,0,0,.18)]" : "text-[#e3eaf5] hover:bg-white/10"}`}
                  >
                    <span className={`grid h-[19px] w-[19px] shrink-0 place-items-center rounded-[5px] ${isActive ? "bg-white/15 text-white" : "bg-[#263e5b] text-[#afc4df]"}`}>
                      <Icon name={link.icon} className="h-[12px] w-[12px]" />
                    </span>
                    {expanded && (
                      <>
                        <span className="flex-1 whitespace-nowrap">{link.label}</span>
                        {link.children && <span className="grid h-[17px] w-[17px] place-items-center rounded-[4px] bg-[#233a57] text-[10px] text-[#b6c8df]">{isOpen ? "⌄" : "›"}</span>}
                        {isActive && <span className="text-[12px]">›</span>}
                      </>
                    )}
                  </button>
                  {expanded && link.children && isOpen && (
                    <div className="mb-[5px] ml-[11px] border-l border-[#3e5878] pl-[7px]">
                      {link.children.map((child) => (
                        <button
                          type="button"
                          key={child}
                          onClick={() => onNavigate(child)}
                          className="mb-[3px] flex h-[21px] w-full items-center rounded-[4px] border border-[#314a67] bg-[#1c3552] px-[7px] text-left text-[8px] font-semibold text-[#d9e5f3] hover:bg-[#294866]"
                        >
                          <span className="mr-[5px] text-[#83bfff]">•</span>{child}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </nav>

      <button
        type="button"
        aria-label="Demo User account"
        className={`m-[9px] flex h-[41px] items-center rounded-[8px] border border-[#344d6a] bg-[#1d3552] text-left ${expanded ? "gap-[7px] px-[6px]" : "justify-center"}`}
        onClick={() => onNavigate("Demo User · Admin Account")}
      >
        <span className="grid h-[24px] w-[24px] shrink-0 place-items-center rounded-[6px] bg-[#1594e7] text-[9px] font-bold">DE</span>
        {expanded && <span className="leading-[12px]"><span className="block text-[9px] font-semibold">Demo User</span><span className="block text-[8px] text-[#9eb4ce]">Admin Account</span></span>}
      </button>
    </aside>
  );
}
