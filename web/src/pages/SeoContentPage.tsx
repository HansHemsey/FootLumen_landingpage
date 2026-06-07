import ButtonLink from "../components/ButtonLink";
import Footer from "../components/Footer";
import GradientBackground from "../components/GradientBackground";
import Navbar from "../components/Navbar";
import ResponsibleNotice from "../components/ResponsibleNotice";
import type { TrackingEvent } from "../analytics/tracking";
import { linkOrFallback, links } from "../config/links";
import type { SeoContentPage } from "../content/seoContent";

type SeoContentPageProps = {
  page: SeoContentPage;
};

function hrefForCta(kind: SeoContentPage["ctas"][number]["kind"]) {
  if (kind === "discord") return linkOrFallback(links.discordInvite, "/discord");
  if (kind === "allAccess") return linkOrFallback(links.stripeAllAccess, "/offres");
  if (kind === "competition") return "/offres#pricing";
  if (kind === "methodology") return "/methodologie";
  if (kind === "glossary") return "/glossaire";
  if (kind === "responsible") return "/jeu-responsable";
  if (kind === "implicitTool") return "/outils/probabilite-implicite";
  if (kind === "combinedTool") return "/outils/probabilite-combinee";
  return "/offres";
}

function trackingForCta(kind: SeoContentPage["ctas"][number]["kind"]): TrackingEvent | undefined {
  if (kind === "discord") return "click_discord";
  if (kind === "allAccess") return "click_stripe_all_access";
  return undefined;
}

export default function SeoContentPageView({ page }: SeoContentPageProps) {
  return (
    <>
      <GradientBackground />
      <Navbar />
      <main id="main-content" className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-signal-blue">{page.eyebrow}</p>
        <h1 className="mt-4 text-balance text-4xl font-black leading-tight text-slate-950 sm:text-6xl">{page.title}</h1>
        <p className="mt-5 max-w-3xl text-lg font-bold leading-8 text-slate-600">{page.intro}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {page.ctas.map((cta) => (
            <ButtonLink
              key={cta.label}
              href={hrefForCta(cta.kind)}
              variant={cta.kind === "discord" ? "primary" : "secondary"}
              aria-label={cta.label}
              trackingEvent={trackingForCta(cta.kind)}
            >
              {cta.label}
            </ButtonLink>
          ))}
        </div>

        <div className="mt-12 grid gap-7">
          {page.sections.map((section) => (
            <section key={section.title} className="data-panel rounded-lg p-6">
              <h2 className="text-2xl font-black text-slate-950">{section.title}</h2>
              <div className="mt-4 space-y-4 text-base font-semibold leading-8 text-slate-600">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {section.bullets ? (
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="match-chip">
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <section className="mt-10 rounded-lg border border-cyan-100 bg-white/80 p-6 shadow-lift">
          <h2 className="text-2xl font-black text-slate-950">À lire ensuite</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {page.related.map((item) => (
              <a key={item.href} href={item.href} className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-black text-slate-700 transition hover:border-signal-cyan hover:text-slate-950">
                {item.label}
              </a>
            ))}
          </div>
        </section>

        <div className="mt-8">
          <ResponsibleNotice />
        </div>
      </main>
      <Footer />
    </>
  );
}
