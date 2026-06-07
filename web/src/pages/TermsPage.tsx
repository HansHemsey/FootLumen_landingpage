import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-black uppercase text-signal-blue">Cadre d’utilisation</p>
        <h1 className="mt-3 text-4xl font-black text-slate-950">Conditions d’utilisation</h1>
        <div className="mt-8 space-y-8 rounded-lg border border-slate-200 bg-white/[0.82] p-6 leading-8 text-slate-700 shadow-lift">
          <section>
            <h2 className="text-xl font-black text-slate-950">Accès au service</h2>
            <p className="mt-3">Le Discord gratuit donne accès à la communauté, aux annonces et aux informations générales. Les analyses premium sont accessibles selon l’abonnement choisi.</p>
          </section>
          <section>
            <h2 className="text-xl font-black text-slate-950">Abonnements</h2>
            <p className="mt-3">Les abonnements sont souscrits via Stripe à partir des liens configurés. La landing page ne traite pas les paiements directement.</p>
          </section>
          <section>
            <h2 className="text-xl font-black text-slate-950">Règles communautaires</h2>
            <p className="mt-3">Les membres doivent respecter les règles du Discord, les autres utilisateurs et les décisions de modération.</p>
          </section>
          <section>
            <h2 className="text-xl font-black text-slate-950">Limites</h2>
            <p className="mt-3">Les publications sont des analyses probabilistes. Elles ne constituent pas un conseil financier et ne garantissent jamais l’issue d’un événement sportif.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
