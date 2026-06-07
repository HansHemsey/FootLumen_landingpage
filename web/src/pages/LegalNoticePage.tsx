import LegalLayout from "../components/LegalLayout";

export default function LegalNoticePage() {
  return (
    <LegalLayout
      eyebrow="Informations légales"
      title="Mentions légales"
      description="Informations à compléter avant mise en production avec l’identité de l’éditeur, l’hébergeur et les coordonnées de contact."
    >
      <section>
        <h2 className="text-xl font-black text-slate-950">Éditeur du site</h2>
        <p className="mt-3">
          Identité de l’éditeur, forme juridique, adresse, email de contact et numéro d’enregistrement à compléter avant diffusion publique.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Hébergement</h2>
        <p className="mt-3">
          Le site statique est prévu pour être hébergé sur un VPS. Le nom de l’hébergeur, son adresse et ses coordonnées doivent être ajoutés ici.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Propriété intellectuelle</h2>
        <p className="mt-3">
          Les textes, interfaces, visuels et éléments de marque Soccer Pronos sont protégés. Toute reproduction non autorisée est interdite.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-slate-950">Responsabilité éditoriale</h2>
        <p className="mt-3">
          Les contenus publiés sont des analyses football probabilistes. Ils ne constituent pas un conseil financier et ne remplacent pas
          le jugement personnel de l’utilisateur.
        </p>
      </section>
    </LegalLayout>
  );
}
