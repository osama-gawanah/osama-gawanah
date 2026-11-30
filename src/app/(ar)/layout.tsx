import { PortfolioDocument, portfolioMetadata } from "../portfolio-document";
export const metadata = portfolioMetadata("ar");
export default function Layout({ children }: { children: React.ReactNode }) { return <PortfolioDocument locale="ar">{children}</PortfolioDocument>; }
