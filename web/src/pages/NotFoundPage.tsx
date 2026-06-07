import ButtonLink from "../components/ButtonLink";
import Footer from "../components/Footer";
import GradientBackground from "../components/GradientBackground";
import Navbar from "../components/Navbar";

export default function NotFoundPage() {
  return (
    <>
      <GradientBackground />
      <Navbar />
      <main id="main-content" className="mx-auto flex min-h-[70vh] w-full max-w-4xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-signal-blue">Erreur 404</p>
        <h1 className="mt-4 text-balance text-4xl font-black leading-tight text-slate-950 sm:text-6xl">
          Cette page n’existe pas.
        </h1>
        <p className="mt-5 max-w-2xl text-lg font-bold leading-8 text-slate-600">
          Le lien demandé ne correspond à aucune page FootLumen. Vous pouvez revenir à l’accueil, explorer la méthodologie ou consulter les offres.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/" aria-label="Retourner à l’accueil FootLumen">Retour à l’accueil</ButtonLink>
          <ButtonLink href="/methodologie" variant="secondary" aria-label="Lire la méthodologie FootLumen">Méthodologie</ButtonLink>
        </div>
      </main>
      <Footer />
    </>
  );
}
