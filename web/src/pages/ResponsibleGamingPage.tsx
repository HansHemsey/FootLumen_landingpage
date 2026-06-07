import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function ResponsibleGamingPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-black uppercase text-signal-blue">Prévention</p>
        <h1 className="mt-3 text-4xl font-black text-slate-950">Jeu responsable</h1>
        <div className="mt-8 space-y-8 rounded-lg border border-slate-200 bg-white/[0.82] p-6 leading-8 text-slate-700 shadow-lift">
          <section>
            <h2 className="text-xl font-black text-slate-950">Réservé aux majeurs</h2>
            <p className="mt-3">Soccer Pronos s’adresse exclusivement aux personnes légalement autorisées à parier dans leur pays de résidence.</p>
          </section>
          <section>
            <h2 className="text-xl font-black text-slate-950">Restez prudent</h2>
            <p className="mt-3">Une analyse probabiliste reste incertaine. Ne misez jamais plus que ce que vous pouvez vous permettre de perdre et ne cherchez pas à compenser une perte.</p>
          </section>
          <section>
            <h2 className="text-xl font-black text-slate-950">Faites une pause si nécessaire</h2>
            <p className="mt-3">Si le jeu prend trop de place, faites une pause, utilisez les outils de limitation disponibles auprès des opérateurs et contactez un organisme d’aide adapté à votre pays.</p>
          </section>
          <section>
            <h2 className="text-xl font-black text-slate-950">Nature du service</h2>
            <p className="mt-3">Soccer Pronos fournit des contenus d’analyse football. Le service ne remplace ni votre jugement, ni les règles de prudence personnelle.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
