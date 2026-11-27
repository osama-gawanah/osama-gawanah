/**
 * Generates a career-ops compatible `cv.md` from src/data/resume.tsx.
 *
 * resume.tsx is the single source of truth for the portfolio. career-ops wants a
 * plain markdown CV, so rather than maintaining two copies we transpile the TSX
 * data module on the fly (via the TypeScript compiler that ships as a devDep),
 * stub out the icon imports it pulls in for the UI, and render markdown from it.
 *
 *   node scripts/generate-cv.mjs [--out <path>]
 */

import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE = path.join(ROOT, "src", "data", "resume.tsx");

function parseArgs(argv) {
  const outIndex = argv.indexOf("--out");
  const out = outIndex !== -1 ? argv[outIndex + 1] : "cv.md";
  if (outIndex !== -1 && !out) {
    throw new Error("--out requires a path");
  }
  return { out: path.resolve(ROOT, out) };
}

/**
 * resume.tsx imports React icon components purely for the navbar/social UI.
 * Those imports can't resolve outside Next's module graph, so drop them and
 * null out every `icon:` value before handing the module to Node.
 */
async function loadResumeData() {
  const source = await readFile(SOURCE, "utf8");

  const stripped = source
    .split("\n")
    .filter((line) => !/^\s*import\s/.test(line))
    .join("\n")
    .replace(/icon:\s*[A-Za-z_$][\w$.]*/g, "icon: null");

  const { outputText } = ts.transpileModule(stripped, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.Preserve,
    },
  });

  const dir = await mkdtemp(path.join(tmpdir(), "career-ops-cv-"));
  const file = path.join(dir, "resume.data.mjs");
  try {
    await writeFile(file, outputText, "utf8");
    const { DATA } = await import(pathToFileURL(file).href);
    return DATA;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

function formatPeriod(start, end) {
  return `${start} – ${end ?? "Present"}`;
}

function socialLinks(contact) {
  return Object.values(contact.social)
    .filter((entry) => !entry.url.startsWith("mailto:"))
    .map((entry) => `[${entry.name}](${entry.url})`);
}

function renderCv(data) {
  const lines = [];
  const push = (...items) => lines.push(...items);

  push(`# ${data.name}`, "");

  const header = [
    data.description.split(".")[0].trim(),
    data.location,
    data.contact.email,
    data.contact.tel,
    `[Portfolio](${data.url})`,
    ...socialLinks(data.contact),
  ];
  push(header.join(" · "), "");

  push("## Summary", "", data.summary, "");

  push("## Skills", "", data.skills.join(", "), "");

  push("## Experience", "");
  for (const job of data.work) {
    push(
      `### ${job.title} — [${job.company}](${job.href})`,
      `${formatPeriod(job.start, job.end)} · ${job.location}`,
      "",
      job.description,
      ""
    );
  }

  push("## Education", "");
  for (const school of data.education) {
    push(
      `### ${school.degree} — [${school.school}](${school.href})`,
      formatPeriod(school.start, school.end),
      ""
    );
  }

  push("## Projects", "");
  for (const project of data.projects) {
    push(
      `### ${project.title}${project.active ? " (active)" : ""} — [${project.href}](${project.href})`,
      `${project.dates} · ${project.technologies.join(", ")}`,
      "",
      project.description,
      ""
    );
  }

  // Trailing newline, no double blank line at EOF.
  return `${lines.join("\n").replace(/\n+$/, "")}\n`;
}

const { out } = parseArgs(process.argv.slice(2));
const data = await loadResumeData();
await writeFile(out, renderCv(data), "utf8");
console.log(`Wrote ${path.relative(ROOT, out)} from src/data/resume.tsx`);
