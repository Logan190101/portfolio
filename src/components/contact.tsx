import type { Dictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { Reveal } from "./reveal";

// Năm hiện tại, được cache lúc build để trang vẫn là trang tĩnh.
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Contact({ t }: { t: Dictionary }) {
  const year = await currentYear();
  const zalo = site.zaloPhone.replace(/\D/g, "");
  return (
    <section
      id="contact"
      className="scroll-mt-6 px-6 pb-14 pt-32 text-center md:px-8"
      style={{ background: "radial-gradient(80% 80% at 50% 60%, #7A0A18 0%, #3B0008 60%, #1C0004 100%)" }}
    >
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-8">
        <Reveal>
          <h2 className="animate-glow font-display text-[clamp(64px,11vw,150px)] font-normal leading-[0.95] text-ember">LET&apos;S COLLABORATE</h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="max-w-[640px] text-[19px] leading-relaxed text-blush-50">{t.contactLead}</p>
        </Reveal>
        <Reveal delay={0.3} className="flex flex-wrap justify-center gap-3.5">
          {zalo && (
            <a href={`https://zalo.me/${zalo}`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ember px-7 py-4 text-[17px] font-extrabold text-wine-900 transition-transform hover:scale-105">
              Zalo {site.zaloPhone}
            </a>
          )}
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border-[1.5px] border-blush px-7 py-4 text-[17px] font-bold transition-colors hover:bg-white/10">
            LinkedIn
          </a>
          <a href={`mailto:${site.email}`} className="rounded-full border-[1.5px] border-blush px-7 py-4 text-[17px] font-bold transition-colors hover:bg-white/10">
            {site.email}
          </a>
        </Reveal>
        <footer className="mt-14 flex w-full flex-wrap justify-between gap-3 border-t border-white/20 pt-6 text-sm text-blush">
          <span>© {year} {site.englishName} ({site.name}) · Ho Chi Minh City</span>
          <span>{t.footer}</span>
        </footer>
      </div>
    </section>
  );
}
