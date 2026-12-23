import type { Dictionary } from "@/content/dictionary";
import { Reveal } from "./reveal";

export function Experience({ t }: { t: Dictionary }) {
  return (
    <section id="exp" className="scroll-mt-6 bg-[#EDEAEA] px-6 py-28 text-wine-900 md:px-8">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-11">
        <Reveal className="flex flex-col gap-2.5">
          <div className="self-start bg-crimson px-3.5 py-1.5 text-[15px] font-extrabold tracking-wider text-white">EXPERIENCE</div>
          <h2 className="font-display text-[clamp(52px,7vw,90px)] font-normal leading-none">{t.expTitle}</h2>
        </Reveal>
        {t.jobs.map((j) => (
          <Reveal key={j.company}>
            <article className="flex flex-wrap gap-x-12 gap-y-6 rounded-[22px] bg-white p-9">
              <div className="flex flex-[1_1_260px] flex-col gap-2">
                <h3 className="font-display text-[44px] font-normal leading-none">{j.company}</h3>
                <div className="text-lg font-extrabold">{j.role}</div>
                <div className="text-[15px] font-bold text-[#6B1A24]">{j.time}</div>
              </div>
              <div className="flex flex-[2_1_420px] flex-col gap-4">
                <ul className="list-disc space-y-1 pl-5 text-base leading-[1.75] text-wine-800">
                  {j.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {j.stack.map((s) => (
                    <span key={s} className="rounded-full bg-[#F6E3E3] px-3 py-1.5 text-[13px] font-bold">{s}</span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
        <p className="text-base text-wine-800">
          <b>{t.edu}</b> · Industrial University of Ho Chi Minh City
        </p>
      </div>
    </section>
  );
}
