import type { ReactNode } from "react";
import Footer from "./Footer";
import GradientBackground from "./GradientBackground";
import LegalPageHeader from "./LegalPageHeader";
import Navbar from "./Navbar";
import Seo from "./Seo";

type LegalLayoutProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export default function LegalLayout({ eyebrow, title, description, children }: LegalLayoutProps) {
  return (
    <>
      <Seo title={`${title} — Soccer Pronos`} description={description} />
      <GradientBackground />
      <Navbar />
      <main className="mx-auto min-h-screen max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <LegalPageHeader eyebrow={eyebrow} title={title} description={description} />
        <div className="space-y-8 rounded-lg border border-slate-200 bg-white/[0.82] p-6 leading-8 text-slate-700 shadow-lift">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
