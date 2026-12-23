import type { MockupText } from "@/content/dictionary";
import { BrowserFrame } from "./browser-frame";

export function SnapSalesMockup({ m }: { m: MockupText }) {
  const stats = [
    { label: m.clicks, value: m.clicksNum, accent: false },
    { label: m.videosMade, value: "326", accent: false },
    { label: m.rendering, value: "4", accent: true },
  ];
  return (
    <BrowserFrame url="snapsales.app/videos" bar="#1C1928" barText="#8D88A0" urlBg="#12101C" className="bg-[#12101C] text-[#D9D4E6]">
      <div className="hidden w-[22%] flex-col gap-1.5 bg-[#171424] px-2.5 py-3.5 sm:flex">
        <div className="mb-2 text-sm font-extrabold text-white">SnapSales</div>
        <div className="rounded-md px-2 py-[7px]">Smartlinks</div>
        <div className="rounded-md bg-salmon px-2 py-[7px] font-bold text-[#12101C]">Videos AI</div>
        <div className="rounded-md px-2 py-[7px]">Templates</div>
        <div className="rounded-md px-2 py-[7px]">{m.navProducts}</div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="truncate text-[15px] font-extrabold text-white">{m.createVideo}</div>
          <div className="shrink-0 rounded-md bg-salmon px-2.5 py-1 font-bold text-[#12101C]">{m.newVideo}</div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {stats.map((s) => (
            <div key={s.label} className="rounded-lg bg-[#1C1928] p-2">
              <div className="truncate text-[10px] text-[#8D88A0]">{s.label}</div>
              <div className={`text-[17px] font-extrabold ${s.accent ? "text-salmon" : "text-white"}`}>{s.value}</div>
            </div>
          ))}
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-4 gap-2">
          <div className="flex items-end rounded-lg bg-gradient-to-br from-salmon to-[#6B2BD9] p-1.5">
            <span className="rounded bg-black/45 px-1.5 py-0.5 text-[10px]">{m.done}</span>
          </div>
          <div className="flex items-end rounded-lg bg-gradient-to-br from-[#FFB36B] to-crimson p-1.5">
            <span className="rounded bg-black/45 px-1.5 py-0.5 text-[10px]">{m.done}</span>
          </div>
          <div className="flex flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#4A4560] bg-[#1C1928]">
            <span className="block h-[5px] w-3/5 rounded bg-[#2C2840]">
              <span className="block h-[5px] w-[65%] rounded bg-salmon" />
            </span>
            <span className="text-[10px]">Kling · 65%</span>
          </div>
          <div className="flex items-center justify-center rounded-lg border border-dashed border-[#4A4560] bg-[#1C1928] text-center text-[10px]">
            {m.queued}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}
