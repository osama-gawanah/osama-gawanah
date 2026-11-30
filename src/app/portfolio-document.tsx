import { PortfolioLocaleProvider } from "@/i18n/portfolio-locale";
import { messages } from "@/i18n/messages";
import { localizedPath, type Locale } from "@/i18n/routing";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";
import "./portfolio.css";
import "./scene.css";
import "./work-reel.css";
import "./footer.css";
import "./smooth-scroll.css";
const baseMetadata: Metadata = {
  metadataBase: new URL("https://osamagawanah.com"),
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon" }, { url: "/images/osama-icon.png", type: "image/png", sizes: "192x192" }],
    apple: [{ url: "/images/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
  },
};
export function portfolioMetadata(locale: Locale, pathname?: string): Metadata {
  const copy = messages[locale];
  return {
    ...baseMetadata,
    title: { default: copy.name + " — " + copy.title, template: "%s · " + copy.name },
    description: copy.description,
    openGraph: { title: copy.name + " | " + copy.title, description: copy.description, images: ["/images/osama-portrait.png"] },
    alternates: pathname ? {
      canonical: localizedPath(pathname, locale),
      languages: { ar: localizedPath(pathname, "ar"), en: localizedPath(pathname, "en") },
    } : undefined,
  };
}

export function PortfolioDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <html lang={locale} dir={locale === "en" ? "ltr" : "rtl"} suppressHydrationWarning><head><link rel="preload" href="/fonts/vexa-regular.ttf" as="font" type="font/ttf" crossOrigin="anonymous" /><link rel="preload" href="/fonts/thmanyah-sans-regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head><body><ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="portfolio-theme-v1"><QueryProvider><TooltipProvider delayDuration={0}><PortfolioLocaleProvider locale={locale}>{children}</PortfolioLocaleProvider></TooltipProvider></QueryProvider></ThemeProvider></body></html>;
}
