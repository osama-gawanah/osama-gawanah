import Navbar from "@/components/navbar";
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <div dir="ltr" lang="en" className="relative mx-auto min-h-screen max-w-2xl px-6 py-12 sm:py-24">{children}<Navbar locale="en" /></div>;
}
