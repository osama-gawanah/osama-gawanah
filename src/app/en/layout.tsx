import { PortfolioDocument, portfolioMetadata } from "../portfolio-document";
export const metadata = portfolioMetadata("en");
export default function Layout({ children }: { children: React.ReactNode }) { return <PortfolioDocument locale="en">{children}</PortfolioDocument>; }
