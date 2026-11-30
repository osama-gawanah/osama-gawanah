import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";
import "./portfolio.css";
import "./scene.css";
import "./footer.css";
import "./smooth-scroll.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://osamagawanah.com"),
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon" }, { url: "/images/osama-icon.png", type: "image/png", sizes: "192x192" }],
    apple: [{ url: "/images/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: { title: "Osama Gawanah | Frontend Developer", images: ["/images/osama-portrait.png"] },
  title: { default: "أسامة جعوانة — مطوّر واجهات أمامية", template: "%s · Osama Gawanah" },
  description: "أسامة جعوانة، مطوّر واجهات أمامية بخبرة تزيد عن أربع سنوات في React وNext.js وبناء المنصات الرقمية.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ar" dir="rtl" suppressHydrationWarning><head><link rel="preload" href="/fonts/vexa-regular.ttf" as="font" type="font/ttf" crossOrigin="anonymous" /><link rel="preload" href="/fonts/thmanyah-sans-regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head><body><ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="portfolio-theme-v1"><QueryProvider><TooltipProvider delayDuration={0}>{children}</TooltipProvider></QueryProvider></ThemeProvider></body></html>;
}
