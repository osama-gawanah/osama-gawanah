import { WorkPage } from "@/components/portfolio/work-page";
import { messages } from "@/i18n/messages";
export const metadata = { title: messages.ar.work, alternates: { canonical: "/work", languages: { ar: "/work", en: "/en/work" } } };
export default function Page() { return <WorkPage locale="ar" />; }
