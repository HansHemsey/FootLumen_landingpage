import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Trophy, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { trackEvent } from "../analytics/tracking";
import { linkOrFallback, links } from "../config/links";

type CompetitionPickerModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function CompetitionPickerModal({ open, onClose }: CompetitionPickerModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return undefined;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => !element.hasAttribute("disabled"));

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    closeButtonRef.current?.focus();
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
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="competition-picker-title"
            aria-describedby="competition-picker-description"
            className="data-panel max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-lg p-5 sm:p-6"
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-signal-blue">Compétition unique</p>
                <h2 id="competition-picker-title" className="mt-2 text-3xl font-black text-slate-950">
                  Choisissez le championnat à suivre
                </h2>
                <p id="competition-picker-description" className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                  Chaque bouton redirige vers le lien Stripe associé à la compétition sélectionnée. Le paiement reste traité par Stripe.
                </p>
              </div>
              <button
                ref={closeButtonRef}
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
                  <article key={competition.name} className="signal-line rounded-lg border border-slate-200 bg-white/80 p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-cyan-200">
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
                      onClick={() => trackEvent("click_stripe_competition", { competition: competition.name })}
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
