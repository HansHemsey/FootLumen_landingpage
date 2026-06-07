import LegalLayout from "../components/LegalLayout";

export default function PrivacyPage() {
  return (
    <LegalLayout
      eyebrow="Données personnelles"
      title="Politique de confidentialité"
      description="Cette page explique les données minimales liées à la landing, aux redirections externes et aux services utilisés autour de FootLumen."
    >
      <section>
        <h2 className="text-xl font-black text-slate-950">Données collectées par la landing</h2>
        <p className="mt-3">
          La landing est conçue comme un site statique de présentation. Elle ne crée pas de compte utilisateur, ne traite pas de paiement
          et collecte uniquement les informations envoyées volontairement via les formulaires de contact ou de candidature bêta.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Formulaires</h2>
        <p className="mt-3">
          Les formulaires peuvent demander un nom, un email, un pseudo Discord, un sujet et un message. Les envois sont transmis via
          Formspree afin de recevoir et traiter les demandes.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Liens externes</h2>
        <p className="mt-3">
          Les boutons peuvent rediriger vers Stripe pour les abonnements et vers Discord pour la communauté. Ces services appliquent leurs
          propres politiques de confidentialité, conditions et traitements techniques.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Paiements et abonnements</h2>
        <p className="mt-3">
          Les informations de paiement ne transitent pas par cette landing. Elles sont saisies et traitées dans l’environnement Stripe
          lorsque l’utilisateur choisit une offre.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Cookies et analytics</h2>
        <p className="mt-3">
          Aucun outil d’analytics n’est activé par défaut. Le projet prévoit uniquement une option de mesure légère via Plausible si
          `VITE_ANALYTICS_ENABLED` est activé au build. Cette mesure sert à comprendre les pages vues et les clics principaux, sans suivi
          publicitaire invasif.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Vente de données</h2>
        <p className="mt-3">FootLumen ne vend pas de données personnelles via cette landing.</p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Contact</h2>
        <p className="mt-3">
          Les demandes liées aux données personnelles, aux abonnements ou aux informations légales peuvent être envoyées depuis la page
          contact du site.
        </p>
      </section>
    </LegalLayout>
  );
}
