import Link from "next/link";
import type { Dictionary, Locale } from "@/content/dictionary";

export function Nav({ t, locale }: { t: Dictionary; locale: Locale }) {
  const links = [
    { href: "#work", label: t.navWork },
    { href: "#exp", label: t.navExp },
    { href: "#contact", label: t.navContact },
  ];

  return (
    <header className="animate-fade-in absolute inset-x-0 top-0 z-20">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-7 gap-y-4 px-6 py-7 md:px-8">
        <Link href={`/${locale}`} className="text-[22px] font-extrabold">
          <span className="text-salmon">&lt;</span>Logan<span className="text-salmon">/&gt;</span>
        </Link>
        <ul className="hidden flex-wrap gap-x-7 text-[15px] font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-blush transition-colors hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <div role="group" aria-label="Language" className="flex rounded-full border border-white/40 p-1">
            {(["vi", "en"] as const).map((l) => (
              <Link
                key={l}
                href={`/${l}`}
                hrefLang={l}
                aria-current={l === locale ? "page" : undefined}
                className={`grid h-9 min-w-11 place-items-center rounded-full text-sm font-bold uppercase transition-colors ${
                  l === locale ? "bg-white text-wine-700" : "text-white hover:bg-white/10"
                }`}
              >
                {l}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
