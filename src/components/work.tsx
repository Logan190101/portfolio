"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { projectStacks, type Dictionary } from "@/content/dictionary";
import { Reveal } from "./reveal";
import { SnapSalesMockup } from "./mockups/snapsales";
import { SalevoMockup } from "./mockups/salevo";
import { AloudMockup } from "./mockups/aloud";
import { ChatSupporterMockup } from "./mockups/chatsupporter";

type ProjectProps = {
  index: string;
  name: string;
  title: string;
  body: string;
  points: string[];
  stack: string[];
  mockup: React.ReactNode;
  flip?: boolean;
};

function Project({ index, name, title, body, points, stack, mockup, flip }: ProjectProps) {
  return (
    <article className={`flex flex-wrap items-center gap-x-14 gap-y-10 ${flip ? "flex-wrap-reverse" : ""}`}>
      {!flip && <Reveal className="min-w-0 flex-[1_1_560px]">{mockup}</Reveal>}
      <Reveal delay={0.15} className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5 text-wine-900">
        <div className="self-start bg-crimson px-4 py-2 text-[15px] font-extrabold tracking-wider text-white">
          {index} · {name}
        </div>
        <h3 className="text-[32px] font-extrabold leading-tight">{title}</h3>
        <p className="text-base leading-[1.7]">{body}</p>
        <ul className="list-disc space-y-1 pl-5 text-[15px] leading-[1.7]">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          {stack.map((s) => (
            <span key={s} className="rounded-full bg-wine-900/10 px-3 py-1.5 text-[13px] font-bold">{s}</span>
          ))}
        </div>
      </Reveal>
      {flip && <Reveal className="min-w-0 flex-[1_1_560px]">{mockup}</Reveal>}
    </article>
  );
}

export function Work({ t }: { t: Dictionary }) {
  const ref = useRef<HTMLElement>(null);
  // Vòng tròn mở rộng khi cuộn tới, giống cảnh chuyển trong video mẫu.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const clip = useTransform(scrollYProgress, [0, 1], ["circle(12% at 50% 0%)", "circle(150% at 50% 0%)"]);

  return (
    <section id="work" ref={ref} className="relative scroll-mt-6 bg-wine-900">
      <motion.div
        style={{ clipPath: clip, background: "radial-gradient(90% 60% at 50% 20%, #F49A9C 0%, #E06A70 55%, #C94B55 100%)" }}
        className="px-6 pb-32 pt-32 md:px-8"
      >
        <div className="mx-auto flex max-w-[1240px] flex-col gap-24">
          <Reveal className="flex flex-col items-center gap-5 text-center">
            <div className="text-base font-bold tracking-[0.25em] text-wine-800">SELECTED WORK</div>
            <h2 className="font-display text-[clamp(56px,8vw,104px)] font-normal leading-[1.15] pt-2">{t.workTitle}</h2>
            <p className="max-w-[640px] text-[17px] leading-relaxed text-wine-900">{t.workLead}</p>
          </Reveal>

          <Project index="01" name="SNAPSALES" title={t.p1title} body={t.p1body} points={t.p1points} stack={projectStacks.p1stack} mockup={<SnapSalesMockup m={t.m} />} />
          <Project index="02" name="SALEVO" title={t.p2title} body={t.p2body} points={t.p2points} stack={projectStacks.p2stack} mockup={<SalevoMockup m={t.m} />} flip />
          <Project index="03" name="ALOUD" title={t.p3title} body={t.p3body} points={t.p3points} stack={projectStacks.p3stack} mockup={<AloudMockup m={t.m} />} />
          <Project index="04" name="CHATSUPPORTER" title={t.p4title} body={t.p4body} points={t.p4points} stack={projectStacks.p4stack} mockup={<ChatSupporterMockup m={t.m} />} flip />
        </div>
      </motion.div>
    </section>
  );
}
