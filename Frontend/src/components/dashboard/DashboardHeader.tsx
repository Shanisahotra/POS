"use client";

import { Icon } from "./Icon";

type DashboardHeaderProps = {
  onToggleSidebar: () => void;
  onNewSale: () => void;
  onNotice: (message: string) => void;
};

export function DashboardHeader({ onToggleSidebar, onNewSale, onNotice }: DashboardHeaderProps) {
  return (
    <header className="flex h-[43px] items-center justify-between border-b border-[#e3e8f0] bg-white px-[15px]">
      <div className="flex items-center gap-[9px]">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          className="grid h-[26px] w-[26px] place-items-center rounded-[6px] border border-[#dce4ef] text-[#71839b] shadow-[0_1px_3px_rgba(20,40,70,.08)]"
        >
          <Icon name="menu" className="h-[14px] w-[14px]" />
        </button>
        <div className="leading-[15px]">
          <h1 className="text-[12px] font-semibold text-[#192940]">Dashboard</h1>
          <p className="text-[9px] text-[#71829a]">Business overview</p>
        </div>
      </div>

      <div className="flex items-center gap-[6px]">
        <button
          type="button"
          onClick={onNewSale}
          className="flex h-[27px] items-center gap-[5px] rounded-[5px] bg-[#285bad] px-[9px] text-[9px] font-semibold text-white shadow-sm hover:bg-[#204e98]"
        >
          <span className="grid h-[14px] w-[14px] place-items-center rounded-[3px] bg-white/20"><Icon name="plus" className="h-[10px] w-[10px]" /></span>
          New Sale
        </button>

        <button
          type="button"
          onClick={() => onNotice("Demo User · Admin")}
          className="flex h-[34px] items-center gap-[6px] rounded-[6px] border border-[#e0e6ef] bg-white px-[5px] text-left"
        >
          <span className="grid h-[22px] w-[22px] place-items-center rounded-[5px] bg-[#162238] text-[8px] font-bold text-white">DE</span>
          <span className="pr-[4px] leading-[12px]"><span className="block text-[9px] font-semibold">Demo User</span><span className="block text-[8px] text-[#75849a]">Admin</span></span>
        </button>

        <button
          type="button"
          onClick={() => onNotice("You are signed in as Demo User")}
          className="flex h-[27px] items-center gap-[5px] rounded-[5px] border border-[#dfe5ee] px-[9px] text-[9px] font-medium text-[#53647a] hover:bg-[#f6f8fb]"
        >
          <Icon name="logout" className="h-[11px] w-[11px]" />
          Logout
        </button>
      </div>
    </header>
  );
}
