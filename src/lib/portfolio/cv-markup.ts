import owner from "../../data/owner.json";
import { backendSkills, profile } from "../../data/portfolio";

const escape = (value: string) => value.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

// The interactive scene clones this inert local template.
export const cvMarkup = `<article class="cv" lang="en" dir="ltr" data-layer="sheet"><div class="cv__inner">
<header class="cv__top"><img class="cv__mark" data-layer="mark" src="${escape(profile.logo)}" width="48" height="48" alt="">
<div class="cv__headline"><p class="cv__name">${escape(owner.name)}</p><p class="cv__title" data-layer="headline">${escape(owner.title)}</p></div>
<section class="cv__summary" id="cv-summary" data-layer="summary"><h2 class="cv__sr">Professional Summary</h2><p class="cv__lede">${escape(owner.summary)}</p></section>
<a class="cv__pill" id="about-cv-link" data-layer="link" href="/cv"><span class="cv__pill-label">View full CV</span><svg class="cv__pill-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9.25 4.25 13 8l-3.75 3.75"></path></svg></a></header>
<section class="cv__section" id="cv-skills" data-layer="skills"><h2 class="cv__heading">Core Skills</h2><div class="cv__groups"><div class="cv__group"><h3 class="cv__group-name">Frontend Development</h3><ul class="cv__tags">${owner.skills.map(skill => `<li class="cv__tag">${escape(skill)}</li>`).join("")}</ul></div><div class="cv__group"><h3 class="cv__group-name">Backend &amp; Databases</h3><ul class="cv__tags">${backendSkills.map(skill => `<li class="cv__tag">${escape(skill)}</li>`).join("")}</ul></div></div></section>
<section class="cv__section" id="cv-experience" data-layer="experience"><h2 class="cv__heading">Professional Experience</h2><ol class="cv__entries">${owner.work.slice(0, 2).map(job => `<li class="cv__entry"><div class="cv__entry-head"><h3 class="cv__entry-title">${escape(job.title)}</h3><p class="cv__entry-org"><span class="cv__entry-company">${escape(job.company)}</span></p><p class="cv__entry-dates">${escape(job.start)} – ${escape(job.end || "Present")}</p></div><ul class="cv__bullets"><li class="cv__bullet">${escape(job.description.split(". ")[0])}.</li></ul></li>`).join("")}</ol></section>
</div></article>`;
