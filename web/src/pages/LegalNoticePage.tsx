import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function LegalNoticePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-black uppercase text-signal-blue">Informations légales</p>
        <h1 className="mt-3 text-4xl font-black text-slate-950">Mentions légales</h1>
        <div className="mt-8 space-y-8 rounded-lg border border-slate-200 bg-white/[0.82] p-6 leading-8 text-slate-700 shadow-lift">
          <section>
            <h2 className="text-xl font-black text-slate-950">Éditeur du site</h2>
            <p className="mt-3">Identité de l’éditeur, forme juridique, adresse, email de contact et numéro d’enregistrement à compléter avant mise en production.</p>
          </section>
          <section>
            <h2 className="text-xl font-black text-slate-950">Hébergement</h2>
            <p className="mt-3">Le site statique est prévu pour être hébergé sur un VPS. Le nom de l’hébergeur, son adresse et ses coordonnées doivent être ajoutés ici.</p>
          </section>
          <section>
            <h2 className="text-xl font-black text-slate-950">Propriété intellectuelle</h2>
            <p className="mt-3">Les textes, interfaces, visuels et éléments de marque Soccer Pronos sont protégés. Toute reproduction non autorisée est interdite.</p>
          </section>
          <section>
            <h2 className="text-xl font-black text-slate-950">Responsabilité</h2>
            <p className="mt-3">Les contenus publiés sont des analyses probabilistes football. Ils ne constituent pas un conseil financier et ne garantissent jamais l’issue d’un match.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
