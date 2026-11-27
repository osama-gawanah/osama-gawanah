import AIChatDialog from "@/components/ai/ai-chat-dialog";
import { LightRays } from "@/components/light-rays";
import Navbar from "@/components/navbar";
import { QueryProvider } from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import type { ReactNode } from "react";

export function ProfileShell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <QueryProvider>
        <TooltipProvider delayDuration={0}>
          <div className="relative mx-auto min-h-screen max-w-2xl border bg-background px-6 py-12 font-sans antialiased sm:py-24">
            <div className="absolute left-0 top-0 h-[600px] w-full overflow-hidden">
              <LightRays />
            </div>
            {children}
            <Navbar />
            <AIChatDialog />
          </div>
        </TooltipProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
