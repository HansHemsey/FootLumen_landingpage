import Footer from "../components/Footer";
import GradientBackground from "../components/GradientBackground";
import Navbar from "../components/Navbar";
import type { SeoContentPage } from "../content/seoContent";

type ListingPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: SeoContentPage[];
};

export default function ListingPage({ eyebrow, title, description, items }: ListingPageProps) {
  return (
    <>
      <GradientBackground />
      <Navbar />
      <main id="main-content" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-signal-blue">{eyebrow}</p>
        <h1 className="mt-4 text-balance text-4xl font-black leading-tight text-slate-950 sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg font-bold leading-8 text-slate-600">{description}</p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {items.map((item) => (
            <a key={item.path} href={item.path} className="data-panel signal-line rounded-lg p-6 transition hover:border-signal-cyan">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-signal-blue">{item.eyebrow}</p>
              <h2 className="mt-3 text-2xl font-black text-slate-950">{item.title}</h2>
              <p className="mt-3 text-sm font-bold leading-6 text-slate-600">{item.description}</p>
            </a>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
