"use client";

import { usePortfolioLocale } from "@/i18n/portfolio-locale";

const recommendations = [
  {
    name: "Osama Younis",
    role: "Frontend Engineer | React, Next.js, TypeScript | Performance, Scalable UI Architecture, Web Apps",
    date: "2024-05-01",
    relationship: "manager",
    paragraphs: [
      "I have had the privilege of working alongside Osama as a React Front-End Engineer at Dash Company. Osama is a committed software engineer whose dedication to quality is evident in every task he undertakes.",
      "Osama's deep understanding of React and front-end development has made a significant impact on our projects. He is always eager to tackle challenges and seeks out innovative solutions, contributing to our team's success with his detail-oriented approach and clean coding practices.",
      "Beyond his technical skills, Osama's ability to collaborate with team members of all backgrounds stands out. He communicates complex ideas clearly, making them accessible to everyone involved. His reliability and positive attitude are truly valued within our team.",
      "I confidently recommend Osama, knowing that his modesty and dedication will make him a dependable addition to any future team.",
    ],
  },
  {
    name: "Abdallah AlBarmawi",
    role: "Building Something Exciting | AI/ML Engineer",
    date: "2025-02-04",
    relationship: "teammate",
    paragraphs: [
      "I worked with Osama on several projects, and he is an excellent frontend engineer with great skills in React.js.",
      "He writes clean code, solves problems quickly, and creates user-friendly designs. Osama is professional, hardworking, and a great teammate. I highly recommend him.",
    ],
  },
] as const;

export function Recommendations() {
  const { copy, locale, direction } = usePortfolioLocale();
  const formatDate = new Intl.DateTimeFormat(locale === "ar" ? "ar" : "en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });

  return (
    <section
      id="testimonials"
      aria-labelledby="recommendations-title"
      data-footer-edge-source=""
      dir={direction}
      className="scroll-mt-24 bg-[var(--paper)] px-7 pb-[clamp(5rem,10vw,9rem)] text-[var(--ink)] max-[809px]:px-4"
    >
      <div className="mx-auto max-w-[var(--site-max)] border-t border-[var(--rule)] pt-[clamp(3rem,6vw,6rem)]">
        <h2 id="recommendations-title" className="font-normal leading-[1.12] [font-family:var(--title-font)] text-[clamp(3rem,7vw,6.25rem)]">
          {copy.recommendations.title}
        </h2>
        <div className="mt-[clamp(2rem,5vw,4.75rem)]">
          {recommendations.map(recommendation => (
            <figure key={recommendation.name} className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-[clamp(2rem,7vw,8rem)] gap-y-6 border-t border-[var(--rule)] py-[clamp(1.75rem,4vw,3.5rem)] max-[809px]:grid-cols-1">
              <figcaption className="grid content-start justify-items-start gap-2">
                <bdi className="text-2xl font-bold leading-tight">{recommendation.name}</bdi>
                <p lang="en" className="max-w-[34ch] text-base leading-relaxed text-[var(--muted-ink)]">
                  <bdi>{recommendation.role}</bdi>
                </p>
                <p className="text-sm leading-relaxed text-[var(--muted-ink)]">
                  {copy.recommendations[recommendation.relationship]}
                  <br />
                  <time dateTime={recommendation.date}>{formatDate.format(new Date(recommendation.date))}</time>
                </p>
              </figcaption>
              <blockquote lang="en" dir="ltr" className="m-0 grid max-w-[75ch] gap-4 text-start text-[clamp(1rem,1.35vw,1.25rem)] leading-relaxed">
                {recommendation.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

