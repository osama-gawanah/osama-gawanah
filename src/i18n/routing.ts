export type Locale = "ar" | "en";

export function localizedPath(path: string, locale: Locale) {
  if (!/^\/(?![\/\\])/.test(path)) return locale === "en" ? "/en" : "/";
  const base = path.replace(/^\/en(?=\/|[?#]|$)/, "") || "/";
  if (locale === "ar") return base.startsWith("/") ? base : "/" + base;
  return "/en" + (base === "/" ? "" : base.startsWith("/") ? base : "/" + base);
}
