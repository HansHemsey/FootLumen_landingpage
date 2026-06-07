import Footer from "../components/Footer";
import GradientBackground from "../components/GradientBackground";
import Navbar from "../components/Navbar";
import FAQ from "../sections/FAQ";
import Pricing from "../sections/Pricing";

export default function OffersPage() {
  return (
    <>
      <GradientBackground />
      <Navbar />
      <main id="main-content">
        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-signal-blue">Offres</p>
          <h1 className="mt-4 text-balance text-4xl font-black leading-tight text-slate-950 sm:text-6xl">
            Choisir son accès FootLumen
          </h1>
          <p className="mt-5 max-w-3xl text-lg font-bold leading-8 text-slate-600">
            Comparez le Discord gratuit, l’accès Compétition et All Access. Le Discord gratuit donne accès à la communauté et aux annonces, pas aux analyses premium.
          </p>
        </section>
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
