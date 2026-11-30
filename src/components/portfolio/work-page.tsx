import { PortfolioShell } from "./portfolio-shell";
import { WorkReel } from "./work-reel";

export function WorkPage() {
  return (
    <PortfolioShell scrollPage="work">
      <main id="main-content">
        <WorkReel />
      </main>
    </PortfolioShell>
  );
}
