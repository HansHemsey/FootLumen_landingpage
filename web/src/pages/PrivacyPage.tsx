import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-black uppercase text-signal-blue">Données personnelles</p>
        <h1 className="mt-3 text-4xl font-black text-slate-950">Politique de confidentialité</h1>
        <div className="mt-8 space-y-8 rounded-lg border border-slate-200 bg-white/[0.82] p-6 leading-8 text-slate-700 shadow-lift">
          <section>
            <h2 className="text-xl font-black text-slate-950">Données collectées</h2>
            <p className="mt-3">La landing page est conçue pour fonctionner sans compte utilisateur et sans paiement intégré. Les données éventuelles liées aux paiements sont traitées par Stripe.</p>
          </section>
          <section>
            <h2 className="text-xl font-black text-slate-950">Liens externes</h2>
            <p className="mt-3">Les boutons peuvent rediriger vers Stripe ou Discord. Ces services disposent de leurs propres politiques de confidentialité.</p>
          </section>
          <section>
            <h2 className="text-xl font-black text-slate-950">Mesure d’audience</h2>
            <p className="mt-3">Aucun outil d’analytics n’est inclus par défaut. Si un outil est ajouté plus tard, cette page devra être mise à jour.</p>
          </section>
          <section>
            <h2 className="text-xl font-black text-slate-950">Contact</h2>
            <p className="mt-3">L’adresse de contact dédiée aux demandes de confidentialité doit être ajoutée avant la mise en production.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
