import type { MockupText } from "@/content/dictionary";

export function AloudMockup({ m }: { m: MockupText }) {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center gap-[6%] rounded-[14px] px-[4%] py-6 sm:aspect-[16/10] bg-gradient-to-br from-[#FFF4E8] to-[#FFE1D6] text-[#2A1A12] shadow-[0_30px_70px_rgba(59,0,8,0.45)] sm:p-[4%]"
    >
      <div className="flex w-[68%] max-w-[250px] flex-col gap-2.5 overflow-hidden rounded-[26px] border-[6px] border-[#2A1A12] bg-white px-3 py-3.5 text-[11px] sm:h-full sm:w-[36%] sm:max-w-none">
        <div className="flex justify-between gap-1 text-[#8A6A5A]">
          <span className="truncate">{m.scenario}</span>
          <span>3/6</span>
        </div>
        <div className="rounded-xl bg-[#FFF1E8] p-2.5">
          <div className="font-cjk text-base">你想喝什么？</div>
          <div className="text-[#8A6A5A]">Nǐ xiǎng hē shénme?</div>
        </div>
        <div className="self-end rounded-xl bg-[#2A1A12] p-2.5 font-cjk text-sm text-white">我要一杯奶茶</div>
        <div className="rounded-[10px] bg-[#E9F7EE] px-2.5 py-2 text-[#145A32]">{m.feedback}</div>
        <div className="animate-mic mx-auto mt-auto grid size-[52px] shrink-0 place-items-center rounded-full bg-salmon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
          </svg>
        </div>
      </div>
      <div className="hidden flex-1 flex-col gap-2.5 text-[12px] sm:flex">
        <div className="rounded-xl bg-white/80 p-3">
          <div className="text-[13px] font-extrabold">{m.speech}</div>
          <div className="text-[#6A4A3A]">{m.speechNote}</div>
        </div>
        <div className="rounded-xl bg-white/80 p-3">
          <div className="text-[13px] font-extrabold">{m.review}</div>
          <div className="mt-1.5 flex gap-1">
            {["#F07A7E", "#F7A9A0", "#FBD2C8", "#FDE6DF"].map((c) => (
              <span key={c} className="h-[22px] flex-1 rounded" style={{ background: c }} />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between rounded-xl bg-[#2A1A12] p-3 text-white">
          <div>
            <div className="font-extrabold">{m.pass}</div>
            <div className="text-[#E8CFC4]">{m.pay}</div>
          </div>
          <span className="font-extrabold text-[#FFB36B]">QR</span>
        </div>
      </div>
    </div>
  );
}
