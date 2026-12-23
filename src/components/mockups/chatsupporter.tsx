import type { MockupText } from "@/content/dictionary";
import { BrowserFrame } from "./browser-frame";

export function ChatSupporterMockup({ m }: { m: MockupText }) {
  return (
    <BrowserFrame url="chatsupporter / rooms" bar="#14241E" barText="#7FA898" urlBg="#0E1A16" className="bg-[#0E1A16] text-[#CFE8DC]">
      <div className="hidden w-[28%] flex-col gap-1.5 bg-[#12211C] p-2.5 sm:flex">
        <div className="mb-1 text-[13px] font-extrabold text-white">{m.rooms}</div>
        <div className="flex justify-between rounded-lg bg-[#1D3A30] p-2">
          <span>{m.r1}</span>
          <span className="rounded-lg bg-[#7FE0B0] px-1.5 font-extrabold text-[#0E1A16]">3</span>
        </div>
        <div className="rounded-lg p-2">{m.r2}</div>
        <div className="rounded-lg p-2">{m.r3}</div>
        <div className="mt-auto flex items-center gap-1.5 text-[#7FE0B0]">
          <span className="size-2 rounded-full bg-[#7FE0B0]" />
          {m.online}
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3">
        <div className="flex gap-2">
          <span className="size-[26px] shrink-0 rounded-full bg-[#3B6E5C]" />
          <div>
            <div className="font-bold text-white">
              Minh Anh <span className="font-normal text-[#7FA898]">14:02</span>
            </div>
            <div>{m.m1}</div>
          </div>
        </div>
        <div className="flex gap-2">
          <span className="grid size-[26px] shrink-0 place-items-center rounded-full bg-[#7FE0B0] font-extrabold text-[#0E1A16]">B</span>
          <div>
            <div className="font-bold text-[#7FE0B0]">
              {m.bot} <span className="font-normal text-[#7FA898]">14:02</span>
            </div>
            <div>{m.m2}</div>
          </div>
        </div>
        <div className="italic text-[#7FA898]">{m.typing}</div>
        <div className="mt-auto rounded-lg bg-[#14241E] px-3 py-2 text-[#7FA898]">{m.input}</div>
      </div>
    </BrowserFrame>
  );
}
