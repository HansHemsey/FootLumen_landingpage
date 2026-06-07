import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Trophy, X } from "lucide-react";
import { useEffect } from "react";
import { linkOrFallback, links } from "../config/links";

type CompetitionPickerModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function CompetitionPickerModal({ open, onClose }: CompetitionPickerModalProps) {
  useEffect(() => {
    if (!open) return undefined;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-slate-950/45 p-3 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="presentation"
          onMouseDown={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="competition-picker-title"
            aria-describedby="competition-picker-description"
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-slate-200 bg-white p-5 shadow-glow sm:p-6"
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase text-signal-blue">Compétition unique</p>
                <h2 id="competition-picker-title" className="mt-2 text-3xl font-black text-slate-950">
                  Choisissez le championnat à suivre
                </h2>
                <p id="competition-picker-description" className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                  Chaque bouton redirige vers le lien Stripe associé à la compétition sélectionnée. Le paiement reste traité par Stripe.
                </p>
              </div>
              <button
                type="button"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 hover:text-slate-950"
                onClick={onClose}
                aria-label="Fermer la sélection de compétition"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {links.competitions.map((competition) => {
                const href = linkOrFallback(competition.url, "#pricing");
                const external = href.startsWith("http");

                return (
                  <article key={competition.name} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-signal-blue">
                        <Trophy className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-slate-950">{competition.name}</h3>
                        <p className="mt-1 text-sm leading-6 text-slate-600">{competition.description}</p>
                      </div>
                    </div>
                    <a
                      href={href}
                      className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-3 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      aria-label={`S’abonner à ${competition.name} via Stripe`}
                    >
                      S’abonner
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>

            <p className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm font-bold leading-6 text-amber-950">
              Le Discord gratuit reste ouvert pour la communauté et les annonces. Les analyses et prédictions sont réservées aux abonnés.
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
