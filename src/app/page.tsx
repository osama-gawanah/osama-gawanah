import { PortfolioShell } from "@/components/portfolio/portfolio-shell";
import { Hero } from "@/components/portfolio/hero";
import { WorkGallery } from "@/components/portfolio/work-gallery";
import { About } from "@/components/portfolio/about";
export default function HomePage() {
  return <PortfolioShell scrollPage="home"><main id="main-content"><Hero /><WorkGallery /><About /></main></PortfolioShell>;
}
