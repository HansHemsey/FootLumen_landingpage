import LegalLayout from "../components/LegalLayout";

export default function PrivacyPage() {
  return (
    <LegalLayout
      eyebrow="Données personnelles"
      title="Politique de confidentialité"
      description="Cette page explique les données minimales liées à la landing, aux redirections externes et aux services utilisés autour de Soccer Pronos."
    >
      <section>
        <h2 className="text-xl font-black text-slate-950">Données collectées par la landing</h2>
        <p className="mt-3">
          La landing est conçue comme un site statique de présentation. Elle ne crée pas de compte utilisateur, ne traite pas de paiement
          et ne demande pas d’information personnelle directement dans son interface.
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
          Aucun outil d’analytics n’est configuré par défaut dans ce projet. Si une mesure d’audience ou un outil de suivi est ajouté plus
          tard, cette page devra être mise à jour avant diffusion.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Vente de données</h2>
        <p className="mt-3">Soccer Pronos ne vend pas de données personnelles via cette landing.</p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Contact</h2>
        <p className="mt-3">
          L’adresse de contact officielle doit être complétée avant la mise en production. Elle servira aux demandes liées aux données
          personnelles, aux abonnements et aux informations légales.
        </p>
      </section>
    </LegalLayout>
  );
}
