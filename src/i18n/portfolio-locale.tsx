"use client";

import { createContext, useContext, type ReactNode } from "react";
import { localizedPath, type Locale } from "./routing";
import { messages } from "./messages";

const context = createContext<{ locale: Locale; pathname: string }>({ locale: "ar", pathname: "/" });

export function PortfolioLocaleProvider({ locale, pathname = "/", children }: { locale: Locale; pathname?: string; children: ReactNode }) {
  return <context.Provider value={{ locale, pathname }}>{children}</context.Provider>;
}

export function usePortfolioLocale() {
  const { locale, pathname } = useContext(context);
  return {
    locale,
    pathname,
    direction: locale === "en" ? "ltr" as const : "rtl" as const,
    copy: messages[locale],
    href: (path: string) => localizedPath(path, locale),
  };
}
