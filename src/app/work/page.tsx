import type { Metadata } from "next";
import { PortfolioShell } from "@/components/portfolio/portfolio-shell";
import { ProjectGrid } from "@/components/portfolio/work-gallery";
export const metadata: Metadata = { title: "الأعمال" };
export default function WorkPage() {
  return <PortfolioShell scrollPage="work"><main id="main-content" className="work-page"><h1>أعمــــــــــــال.<br /><span>مـــــــخــــتارة</span></h1><ProjectGrid /></main></PortfolioShell>;
}
