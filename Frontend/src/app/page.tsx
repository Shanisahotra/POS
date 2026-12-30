"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Icon, type IconName } from "@/components/dashboard/Icon";
import { Sidebar } from "@/components/dashboard/Sidebar";

const stats: {
  title: string;
  value: string;
  icon: IconName;
  tint: string;
  valueColor?: string;
}[] = [
  { title: "Today’s Sales", value: "Rs. 0.00", icon: "cart", tint: "bg-[#e8f0ff] text-[#2863b7]" },
  { title: "Accounts Receivable", value: "Rs. 140,008,724,082.22", icon: "wallet", tint: "bg-[#e5f7f0] text-[#079b69]", valueColor: "text-[#008b62]" },
  { title: "Accounts Payable", value: "Rs. 1,638,675.00", icon: "wallet", tint: "bg-[#fff0e9] text-[#d44f25]", valueColor: "text-[#c84424]" },
  { title: "Monthly Expenses", value: "Rs. 28,500.00", icon: "bars", tint: "bg-[#f1eaff] text-[#8052db]" },
];

const ranges = {
  "7 Days": ["24 Dec", "25 Dec", "26 Dec", "27 Dec", "28 Dec", "29 Dec", "30 Dec"],
  "30 Days": ["01 Dec", "06 Dec", "11 Dec", "16 Dec", "21 Dec", "26 Dec", "30 Dec"],
  "This Month": ["01 Dec", "05 Dec", "10 Dec", "15 Dec", "20 Dec", "25 Dec", "30 Dec"],
};

type Range = keyof typeof ranges;

export default function Home() {
  const [range, setRange] = useState<Range>("7 Days");
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [showSale, setShowSale] = useState(false);
  const [notice, setNotice] = useState("");

  return (
    <main className="flex min-h-screen bg-[#f5f7fb] font-sans text-[#10213b]">
      <Sidebar expanded={sidebarExpanded} onNavigate={setNotice} />

      <div className="min-w-0 flex-1">
        <DashboardHeader
          onToggleSidebar={() => setSidebarExpanded((expanded) => !expanded)}
          onNewSale={() => setShowSale(true)}
          onNotice={setNotice}
        />

        <div className="px-[15px] pb-4 pt-[15px]">
          <section className="flex min-h-[73px] items-center justify-between rounded-[11px] border border-[#d7e4f6] bg-[#f1f6ff] px-[15px] py-3">
            <div>
              <h2 className="text-[16px] font-bold tracking-[-.25px] text-[#122b4a]">Welcome, Demo User</h2>
              <p className="mt-[4px] text-[9px] text-[#647994]">Here is your business performance today.</p>
            </div>
            <div className="rounded-[7px] border border-[#d8e2f0] bg-white px-[11px] py-[9px] text-[9px] font-medium text-[#203752]">30 Dec 2026, Wednesday</div>
          </section>

          <section aria-label="Business summary" className="mt-[13px] grid grid-cols-1 gap-[10px] sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <button
                type="button"
                key={stat.title}
                onClick={() => setNotice(`${stat.title}: ${stat.value}`)}
                className="group flex h-[105px] min-w-0 flex-col justify-between rounded-[12px] border border-[#d9e3f0] bg-white p-[10px] text-left shadow-[0_2px_5px_rgba(29,57,91,.025)] transition hover:-translate-y-px hover:border-[#aac5eb] hover:shadow-sm"
              >
                <span className="flex items-center gap-[7px] text-[9px] font-medium text-[#354a66]">
                  <span className={`grid h-[24px] w-[24px] place-items-center rounded-[7px] ${stat.tint}`}><Icon name={stat.icon} className="h-[14px] w-[14px]" /></span>
                  {stat.title}
                </span>
                <strong className={`overflow-hidden text-ellipsis whitespace-nowrap text-[16px] font-bold tracking-[-.2px] ${stat.valueColor ?? "text-[#122b4a]"}`}>{stat.value}</strong>
                <span className="flex items-center justify-between text-[8px] text-[#71839a]">
                  <span>View detailed records</span><span className="text-[14px] leading-none text-[#8da0b7]">›</span>
                </span>
              </button>
            ))}
          </section>

          <section className="mt-[13px] overflow-hidden rounded-[12px] border border-[#d9e3f0] bg-white px-[15px] pb-[13px] pt-[13px]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[12px] font-semibold text-[#172b47]">Sales Overview</h2>
                <p className="mt-[2px] text-[8px] text-[#687b95]">Net sales · PKR</p>
              </div>
              <div className="flex gap-[4px]">
                {(Object.keys(ranges) as Range[]).map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setRange(item)}
                    className={`h-[24px] rounded-[5px] border px-[7px] text-[8px] font-medium transition ${range === item ? "border-[#2a5dad] bg-[#285bad] text-white shadow-sm" : "border-[#d9e3f0] bg-white text-[#254363] hover:bg-[#f4f7fc]"}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative mt-[17px] h-[302px] min-w-[500px] max-md:h-[265px]">
              <div className="absolute inset-x-[9%] bottom-[19%] top-[9%] flex flex-col justify-between">
                {[1, 1, 1, 0].map((tick, index) => (
                  <div key={index} className="relative border-t border-[#dbe3ed]">
                    <span className="absolute -left-[19px] -top-[9px] text-[14px] leading-none text-[#58708f]">{tick}</span>
                  </div>
                ))}
              </div>
              <div className="absolute inset-x-[9%] bottom-[5%] top-[81%] border-t-[3px] border-[#2866f0]">
                <div className="absolute -top-[7px] flex w-full justify-between">
                  {ranges[range].map((day) => <span key={day} className="h-[12px] w-[12px] rounded-full border-[3px] border-[#2866f0] bg-white" />)}
                </div>
                <div className="absolute top-[17px] flex w-full justify-between text-[16px] leading-none text-[#536c91] max-md:text-[12px]">
                  {ranges[range].map((day) => <span key={day}>{day}</span>)}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {notice && (
        <div role="status" className="fixed bottom-4 right-4 z-20 rounded-lg border border-[#cbd9eb] bg-white px-4 py-3 text-[12px] text-[#1c3b61] shadow-lg">
          <div className="flex items-center gap-5">{notice}<button type="button" onClick={() => setNotice("")} className="font-bold text-[#778ba4]">×</button></div>
        </div>
      )}

      {showSale && (
        <div className="fixed inset-0 z-30 grid place-items-center bg-[#0b1c33]/45 p-4" onClick={() => setShowSale(false)}>
          <section onClick={(event) => event.stopPropagation()} className="w-full max-w-[390px] rounded-xl border border-[#d9e3f0] bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-bold text-[#172b47]">New Sale</h2>
              <button type="button" aria-label="Close" onClick={() => setShowSale(false)} className="text-xl text-[#71839a]">×</button>
            </div>
            <p className="mt-1 text-[11px] text-[#71839a]">Start a new point of sale transaction.</p>
            <label className="mt-5 block text-[11px] font-medium text-[#405875]">Customer<input className="mt-1 block h-9 w-full rounded-md border border-[#d7e1ed] px-3 text-[12px] outline-none focus:border-[#4281cf]" placeholder="Select or enter customer" /></label>
            <label className="mt-3 block text-[11px] font-medium text-[#405875]">Sale date<input type="date" defaultValue="2026-12-30" className="mt-1 block h-9 w-full rounded-md border border-[#d7e1ed] px-3 text-[12px] outline-none focus:border-[#4281cf]" /></label>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setShowSale(false)} className="h-9 rounded-md border border-[#d7e1ed] px-3 text-[11px] font-semibold text-[#526780]">Cancel</button>
              <button type="button" onClick={() => { setShowSale(false); setNotice("New sale started"); }} className="h-9 rounded-md bg-[#285bad] px-3 text-[11px] font-semibold text-white">Continue to Sale</button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
