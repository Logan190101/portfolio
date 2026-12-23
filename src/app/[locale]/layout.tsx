import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Anton, Be_Vietnam_Pro, Caveat, Noto_Sans_SC } from "next/font/google";
import { isLocale, locales } from "@/content/dictionary";
import { seo, site } from "@/content/site";
import "../globals.css";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin", "vietnamese"] });
const body = Be_Vietnam_Pro({
  variable: "--font-body",
  weight: ["300", "400", "500", "700", "800"],
  style: ["normal", "italic"],
  subsets: ["latin", "vietnamese"],
});
const caveat = Caveat({ variable: "--font-caveat", weight: "600", subsets: ["latin"] });
const notoSc = Noto_Sans_SC({ variable: "--font-noto-sc", weight: "500", preload: false });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = seo[locale];
  return {
    metadataBase: new URL(site.url),
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}`, languages: { vi: "/vi", en: "/en" } },
    openGraph: { title: t.title, description: t.description, type: "website", locale: locale === "vi" ? "vi_VN" : "en_US" },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} className={`${anton.variable} ${body.variable} ${caveat.variable} ${notoSc.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
