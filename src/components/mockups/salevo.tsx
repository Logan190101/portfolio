import type { MockupText } from "@/content/dictionary";
import { BrowserFrame } from "./browser-frame";

export function SalevoMockup({ m }: { m: MockupText }) {
  const threads = [
    { name: "Chị Mai", preview: m.c1, active: true },
    { name: "Anh Tuấn", preview: m.c2, active: false },
    { name: "Bảo Ngọc", preview: m.c3, active: false },
  ];
  return (
    <BrowserFrame url="salevo.vn/inbox" bar="#F1F2F5" barText="#6B7080" urlBg="#FFFFFF" className="bg-white text-[#2B2F3A]">
      <div className="hidden w-[30%] flex-col border-r border-[#ECEDF1] sm:flex">
        <div className="px-3 py-2.5 text-sm font-extrabold">{m.inbox}</div>
        {threads.map((th) => (
          <div key={th.name} className={`px-3 py-2 ${th.active ? "border-l-[3px] border-crimson bg-[#FFF1F0]" : ""}`}>
            <div className="font-bold">{th.name}</div>
            <div className="truncate text-[10px] text-[#6B7080]">{th.preview}</div>
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 bg-[#FAFAFB] p-3">
        <div className="max-w-[75%] self-start rounded-[10px] bg-[#ECEDF1] px-2.5 py-2">{m.q1}</div>
        <div className="max-w-[78%] self-end rounded-[10px] bg-crimson px-2.5 py-2 text-white">{m.a1}</div>
        <div className="self-end text-[10px] text-[#6B7080]">{m.agentNote}</div>
        <div className="max-w-[75%] self-start rounded-[10px] bg-[#ECEDF1] px-2.5 py-2">{m.q2}</div>
        <div className="mt-auto flex items-center justify-between gap-2 rounded-[10px] border border-[#ECEDF1] bg-white p-2.5">
          <div className="min-w-0">
            <div className="truncate font-extrabold">{m.order}</div>
            <div className="truncate text-[10px] text-[#6B7080]">{m.orderNote}</div>
          </div>
          <span className="shrink-0 rounded-md bg-[#1F9D55] px-2.5 py-1 font-bold text-white">{m.confirm}</span>
        </div>
      </div>
    </BrowserFrame>
  );
}
