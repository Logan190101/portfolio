import type { Dictionary } from "@/content/dictionary";
import { Reveal } from "./reveal";

export function Skills({ t }: { t: Dictionary }) {
  return (
    <section className="bg-wine-950 px-6 py-28 md:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <Reveal>
            <h2 className="whitespace-pre-line font-display text-[clamp(52px,7vw,90px)] font-normal leading-[0.95]">{t.skillsTitle}</h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="max-w-[460px] text-[17px] leading-[1.7] text-blush-50">{t.skillsLead}</p>
          </Reveal>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
          {t.skillGroups.map((g, i) => (
            <Reveal key={g.name} delay={i * 0.1} className="h-full">
              <div className="flex h-full flex-col gap-3.5 rounded-[18px] border border-wine-700 bg-wine-900 p-[26px]">
                <div className="text-sm font-extrabold tracking-[0.2em] text-salmon">{g.name}</div>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li key={item} className="rounded-lg bg-white/10 px-3 py-[7px] text-sm">{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
