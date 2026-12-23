"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useScroll, useTransform } from "motion/react";
import type { Dictionary } from "@/content/dictionary";
import { site } from "@/content/site";

const ease = [0.2, 0.8, 0.2, 1] as const;

// Mốc thời gian (giây) của cảnh mở đầu, dựng theo video mẫu:
// khung + chữ PORTFOLIO → ảnh trồi lên → tên được gõ → đoạn giới thiệu
// → thẻ kinh nghiệm trượt vào, số đếm lên → thẻ WHAT I DO, từng dòng một.
const T = {
  frame: 0.2,
  subtitle: 0.4,
  word: 0.5,
  avatar: 1.6,
  hi: 2.8,
  name: 3.1,
  summaryTitle: 4.1,
  summary: 4.5,
  stats: 5.6,
  whatIDo: 7.0,
};

const SUBTITLE = "BACKEND DEVELOPER & FULLSTACK BUILDER";
const WORD = "PORTFOLIO";

// Chữ hiện ra lần lượt từng ký tự, giống hiệu ứng gõ chữ trong video.
function Typed({ text, delay, step = 0.045, className }: { text: string; delay: number; step?: number; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.05, delay: delay + i * step }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

// Số đếm từ 0 lên giá trị cuối.
function CountUp({ to, delay, duration = 1.8 }: { to: number; delay: number; duration?: number }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const controls = animate(0, to, { duration, delay, ease: "easeOut", onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [to, delay, duration]);
  return <>{value}</>;
}

export function Hero({ t }: { t: Dictionary }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const wordScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const wordOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);
  const avatarY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  // Trên điện thoại các khối xếp dọc, nên tắt hiệu ứng trôi để chúng không đè lên nhau.
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const summaryWords = t.summary.split(" ");

  return (
    <section
      ref={ref}
      className="relative overflow-hidden pt-40 md:min-h-[900px] md:pt-28"
      style={{ background: "radial-gradient(120% 90% at 55% 40%, #9E1426 0%, #5C0711 45%, #2A0006 100%)" }}
    >
      {/* Máy quay đẩy vào chậm suốt cảnh mở đầu, như trong video. */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 9, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative mx-auto max-w-7xl origin-[50%_35%] px-6 md:px-8"
      >
        <p className="mt-3 text-center text-xs font-medium tracking-[0.15em] sm:text-sm sm:tracking-[0.2em] md:text-lg">
          <Typed text={SUBTITLE} delay={T.subtitle} step={0.035} />
        </p>

        <motion.div style={{ scale: wordScale, opacity: wordOpacity }} className="relative origin-top">
          {/* Đường kẻ trên và dưới được vẽ ra từ giữa. */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.6, delay: T.frame, ease }}
            className="absolute inset-x-0 top-0 h-px bg-white/35"
          />
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.6, delay: T.frame + 0.2, ease }}
            className="absolute inset-x-0 bottom-0 h-px bg-white/35"
          />
          <div
            aria-label={WORD}
            className="flex justify-center py-2.5 font-display text-[clamp(52px,18vw,330px)] lg:text-[clamp(60px,21vw,330px)] leading-[0.9] tracking-tight"
          >
            {Array.from(WORD).map((ch, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                initial={{ opacity: 0, y: "18%", filter: "blur(14px)" }}
                animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
                transition={{ duration: 0.9, delay: T.word + i * 0.13, ease }}
                className="bg-gradient-to-b from-[#FFC2C4] via-salmon to-[#B8323C] bg-clip-text text-transparent"
              >
                {ch}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <div className="relative mt-8 flex lg:mt-[clamp(-240px,-13vw,-80px)] flex-wrap items-end justify-center gap-6">
          <motion.div style={wide ? { y: cardsY } : undefined} className="order-3 mb-10 w-full max-w-[340px] flex-[1_1_280px] lg:order-1">
            <div className="flex flex-col gap-4">
              <motion.div
                initial={{ opacity: 0, x: -70 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.1, delay: T.stats, ease }}
                className="glass rounded-[18px] p-6"
              >
                <div className="flex items-center gap-3.5">
                  <div className="font-display text-7xl leading-none">
                    <CountUp to={4} delay={T.stats + 0.4} />+
                  </div>
                  <div>
                    <div className="flex gap-1 text-sm text-blush" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, scale: 0.3 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: T.stats + 0.5 + i * 0.15, ease }}
                        >
                          ★
                        </motion.span>
                      ))}
                    </div>
                    <motion.div
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.7, delay: T.stats + 0.6, ease }}
                      className="text-2xl font-extrabold italic leading-tight"
                    >
                      {t.years}
                    </motion.div>
                  </div>
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: T.stats + 1.1 }}
                  className="mt-3 text-[15px] text-blush-50"
                >
                  Soundlink · ITC Group
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: T.whatIDo, ease }}
                className="glass flex flex-col gap-2.5 rounded-[18px] p-5"
              >
                <div className="self-start bg-crimson px-3.5 py-1.5 text-[15px] font-extrabold tracking-wider">WHAT I DO</div>
                {t.whatIDo.map((w, i) => (
                  <motion.div
                    key={w}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: T.whatIDo + 0.6 + i * 0.4, ease }}
                    className="rounded-[10px] bg-white/15 px-3.5 py-2.5 text-[15px]"
                  >
                    {w}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          <motion.div style={wide ? { y: avatarY } : undefined} className="order-1 w-full max-w-[340px] flex-[0_1_340px] lg:order-2 lg:max-w-[400px] lg:flex-[0_1_400px]">
            <motion.figure
              initial={{ opacity: 0, y: 140 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.6, delay: T.avatar, ease }}
              className="rounded-[30px] border border-white/15 bg-[#0B0B0C]/85 p-5 pb-4 lg:p-6 lg:pb-5 shadow-[0_30px_80px_rgba(20,0,4,0.65)] backdrop-blur-sm"
            >
              <div className="relative aspect-square overflow-hidden rounded-[22px]">
                {site.portrait ? (
                  <Image
                    src={site.portrait}
                    alt={`${site.englishName} (${site.name})`}
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 360px"
                    className="object-cover object-[50%_20%]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-white/5 text-[15px] text-blush">Avatar</div>
                )}
              </div>
              <figcaption className="mt-4 text-center">
                <div className="text-[22px] font-bold">{site.name}</div>
                <div className="mt-1 text-[17px] text-white/50">Backend Engineer</div>
              </figcaption>
            </motion.figure>
          </motion.div>

          <div className="order-2 mb-4 flex w-full max-w-[390px] flex-[1_1_280px] flex-col gap-1.5 [text-shadow:0_2px_18px_rgba(42,0,6,0.7)] lg:order-3 lg:mb-12">
            <motion.div
              initial={{ opacity: 0, x: -10, rotate: -6 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 0.8, delay: T.hi, ease }}
              className="font-script text-[32px] text-blush"
            >
              Hi, I&apos;m
            </motion.div>
            <h1 className="font-display text-[clamp(44px,12vw,58px)] font-normal leading-none tracking-wide">
              <Typed text={site.englishName.toUpperCase()} delay={T.name} step={0.08} />
            </h1>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: T.summaryTitle, ease }}
              className="text-[26px] font-light italic text-blush-50"
            >
              Professional Summary
            </motion.div>
            <div className="relative mt-3 px-4 py-3">
              {/* Khung kính được kéo ra trước, chữ hiện sau. */}
              <motion.div
                aria-hidden="true"
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{ duration: 1, delay: T.summary, ease }}
                className="glass absolute inset-0 rounded-[14px]"
              />
              <p className="relative text-[17px] leading-relaxed text-[#FFEDEB]">
                {summaryWords.map((w, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, filter: "blur(6px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    transition={{ duration: 0.5, delay: T.summary + 0.5 + i * 0.025 }}
                  >
                    {w}{" "}
                  </motion.span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
