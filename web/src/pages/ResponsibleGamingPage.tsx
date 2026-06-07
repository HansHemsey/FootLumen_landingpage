import LegalLayout from "../components/LegalLayout";

export default function ResponsibleGamingPage() {
  return (
    <LegalLayout
      eyebrow="Prévention"
      title="Jeu responsable"
      description="Soccer Pronos parle d’analyse football probabiliste. Le contenu doit être consulté avec recul, modération et responsabilité."
    >
      <section>
        <h2 className="text-xl font-black text-slate-950">Public majeur uniquement</h2>
        <p className="mt-3">
          Les contenus liés aux paris sportifs s’adressent uniquement aux personnes légalement autorisées à parier dans leur pays de résidence.
          Les mineurs ne sont pas le public visé par Soccer Pronos.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Estimations probabilistes</h2>
        <p className="mt-3">
          Les analyses ne prédisent pas l’avenir. Elles présentent une lecture probabiliste et éditoriale d’un contexte sportif à un moment
          donné. Le résultat d’un match reste indépendant de toute analyse publiée.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Budget et modération</h2>
        <p className="mt-3">
          Ne pariez jamais de l’argent que vous ne pouvez pas perdre. Fixez vos limites, faites des pauses régulières et évitez toute
          décision prise sous le coup de l’émotion.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Ne poursuivez pas vos pertes</h2>
        <p className="mt-3">
          Chercher à récupérer rapidement une perte peut augmenter le risque de décisions impulsives. Une pause est souvent préférable à
          une nouvelle prise de risque.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">No Bet est une décision valide</h2>
        <p className="mt-3">
          L’absence de pick fait partie d’une approche responsable. Quand les signaux ne sont pas assez lisibles, ne rien jouer peut être
          la décision la plus cohérente.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Demander de l’aide</h2>
        <p className="mt-3">
          Si le jeu prend trop de place, rapprochez-vous d’un organisme d’aide reconnu dans votre pays, utilisez les outils de limitation
          disponibles auprès des opérateurs et parlez-en à une personne de confiance.
        </p>
      </section>
    </LegalLayout>
  );
}
