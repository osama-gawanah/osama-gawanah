"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePortfolioLocale } from "@/i18n/portfolio-locale";

import Script from "next/script";
import { createElement, useEffect, type CSSProperties } from "react";
import { useTheme } from "next-themes";
import { homepageReelProjects } from "@/data/portfolio";
import { getWorkConfig } from "@/lib/portfolio/work-config";
import { workStyles } from "./work-styles";

export function WorkGallery() {
  const { copy, direction, href, locale } = usePortfolioLocale();
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    if (!resolvedTheme) return;
    document.documentElement.dataset.theme = resolvedTheme;
    document.dispatchEvent(new Event("themechange"));
  }, [resolvedTheme]);
  const config = getWorkConfig(locale);
  const first = homepageReelProjects[0];
  const scrollSpan = ({ coilIn, outro, cardStep }: typeof config.props.desktop.scroll) =>
    (coilIn + homepageReelProjects.length + outro) * cardStep;
  return <>{createElement("coil-gallery", { id: "work", class: workStyles.container },
    <section className={workStyles.section} dir={direction} style={{ width: "100%", "--paper": "var(--token-42f80aff-dba9-4139-a7fa-d3b714fb3c4c)", "--ink": "var(--token-a144ca9a-12e3-46e4-b229-581c790c0a65)", "--accent": "var(--token-ba29992b-4f8c-4e6e-9e92-7c4bd5ae51a1)", "--noise": .09, "--coil-span": scrollSpan(config.props.desktop.scroll), "--card-aspect": 1.7778, "--coil-span-phone": scrollSpan(config.props.phone.scroll) } as CSSProperties}>
      <h2 className={workStyles.sr}>{copy.selected}</h2><div className={workStyles.runway} aria-hidden="true" />
      <div className={workStyles.frame} data-cg="frame"><div className={workStyles.ground} aria-hidden="true" />
        <p className={workStyles.lead} data-cg="lead" aria-hidden="true"><span className={workStyles.rise}><span>{copy.workLine1}</span></span><span className={workStyles.sweep}>{copy.workLine2}</span></p>
        <ul className={workStyles.poster} data-cg="poster">
          {homepageReelProjects.map((project, index) => (
            <li key={project.image}>
              <a data-index={index} href={project.href} target={project.previewOnly ? undefined : "_blank"} rel={project.previewOnly ? undefined : "noopener noreferrer"}>
                <Image unoptimized className={workStyles.posterImage} src={project.image} alt={`${copy.projectAlt} ${project.title}`} width={1080} height={640} loading="lazy" />
                <span className={workStyles.posterTitle}><bdi>{project.title}</bdi>{project.previewOnly && <> · {copy.projectPreview}</>}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className={workStyles.gl} data-cg="gl" aria-hidden="true" /><a className={workStyles.front} data-cg="front" tabIndex={-1} aria-hidden="true" href={first.href ?? undefined} />
        <a className={workStyles.caption} data-cg="caption" tabIndex={-1} aria-hidden="true" href={first.href ?? undefined}><span>{first.title}</span><svg className={workStyles.captionIcon} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" /></svg></a><i className={workStyles.probe} data-cg="probe" aria-hidden="true" />
      </div>
      <div className={workStyles.browseRow}>
        <Link className={workStyles.browseLink} href={href("/work#work-projects")}>
          {copy.browseMoreWork}
          <ArrowRight className={workStyles.browseIcon} size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>,
    <script type="application/json" data-coil-data="" dangerouslySetInnerHTML={{ __html: JSON.stringify(config).replace(/</g, "\\u003c") }} />
  )}<Script id="portfolio-coil" src="/animations/coil.js" type="module" strategy="afterInteractive" /></>;
}
