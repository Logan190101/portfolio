import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/content/dictionary";
import { MotionProvider } from "@/components/motion-provider";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Work } from "@/components/work";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { Contact } from "@/components/contact";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <MotionProvider>
      <div className="overflow-x-clip">
        <Nav t={t} locale={locale} />
        <main>
          <Hero t={t} />
          <Marquee />
          <Work t={t} />
          <Skills t={t} />
          <Experience t={t} />
          <Contact t={t} />
        </main>
      </div>
    </MotionProvider>
  );
}
