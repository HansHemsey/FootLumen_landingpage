import LegalLayout from "../components/LegalLayout";

export default function TermsPage() {
  return (
    <LegalLayout
      eyebrow="Cadre d’utilisation"
      title="Conditions d’utilisation"
      description="Ces conditions résument le fonctionnement de Soccer Pronos : un service d’analyse football diffusé principalement sur Discord, avec des abonnements externes via Stripe."
    >
      <section>
        <h2 className="text-xl font-black text-slate-950">Nature du service</h2>
        <p className="mt-3">
          Soccer Pronos propose du contenu d’analyse football : lectures probabilistes, signaux de confiance, suivis de compétitions,
          combinés éditoriaux et décisions No Bet. Le service ne constitue pas un conseil financier ni une incitation personnalisée.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Contenu probabiliste</h2>
        <p className="mt-3">
          Les contenus publiés expriment une lecture à un instant donné, fondée sur des données, du contexte sportif et une analyse éditoriale.
          Un match reste imprévisible par nature. Les publications doivent être consultées avec recul et responsabilité.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Accès via Discord</h2>
        <p className="mt-3">
          Le Discord gratuit donne accès à la communauté, aux annonces et aux informations générales. Les analyses, prédictions, combinés
          et contenus avancés sont réservés aux espaces premium liés à l’abonnement actif.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Abonnements Stripe</h2>
        <p className="mt-3">
          Les abonnements sont souscrits via Stripe depuis les liens configurés sur la landing. Le site ne traite pas les paiements
          directement. La gestion, la résiliation et les justificatifs liés à l’abonnement dépendent de Stripe ou de l’espace associé.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Comportement dans la communauté</h2>
        <p className="mt-3">
          Les membres doivent respecter les autres utilisateurs, les règles du Discord, les décisions de modération et les limites liées
          aux espaces premium. Les comportements abusifs, le spam, la revente de contenus ou le contournement d’accès peuvent entraîner une restriction.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Évolution du service</h2>
        <p className="mt-3">
          Soccer Pronos peut modifier ses formats, compétitions couvertes, canaux Discord, règles d’accès ou modalités de publication afin
          d’améliorer le service ou de l’adapter aux contraintes opérationnelles.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Responsabilité</h2>
        <p className="mt-3">
          L’utilisateur reste responsable de ses décisions, de son budget et de son usage des informations publiées. Soccer Pronos fournit
          un contenu informatif et analytique, sans prise en charge des pertes, choix personnels ou conséquences liées à une utilisation inadaptée.
        </p>
      </section>
    </LegalLayout>
  );
}
