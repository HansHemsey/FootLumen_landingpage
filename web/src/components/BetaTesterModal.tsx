import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Gift, LockKeyhole, Send, Sparkles, X } from "lucide-react";
import { type FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { links } from "../config/links";
import { site } from "../config/site";

type BetaTesterModalProps = {
  open: boolean;
  onClose: () => void;
  onSubmitted: () => void;
};

type SubmitState = "idle" | "submitting" | "success" | "error";

const requiredError = "Ce champ est requis pour candidater.";

export default function BetaTesterModal({ open, onClose, onSubmitted }: BetaTesterModalProps) {
  const reducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [error, setError] = useState("");
  const selectedCompetitions = ["All Access"];
  const [selectedExpectations, setSelectedExpectations] = useState<string[]>([]);
  const beta = site.beta;
  const endpointConfigured = links.betaFormEndpoint.length > 0;

  const fieldIds = useMemo(
    () => ({
      name: "beta-name",
      email: "beta-email",
      discord: "beta-discord",
      usage: "beta-usage",
      message: "beta-message",
      adult: "beta-adult",
      consent: "beta-consent",
      feedback: "beta-feedback"
    }),
    []
  );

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

  function toggleValue(value: string, current: string[], setter: (values: string[]) => void) {
    setter(current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const form = new FormData(event.currentTarget);
    const payload = {
      source: "footlumen-beta-closed",
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      discord: String(form.get("discord") ?? "").trim(),
      usage: String(form.get("usage") ?? "").trim(),
      message: String(form.get("message") ?? "").trim(),
      competitions: selectedCompetitions,
      expectations: selectedExpectations,
      adultConfirmed: form.get("adultConfirmed") === "on",
      contactConsent: form.get("contactConsent") === "on",
      feedbackCommitment: form.get("feedbackCommitment") === "on",
      createdAt: new Date().toISOString()
    };

    if (!payload.name || !payload.email || !payload.discord || !payload.message) {
      setError("Nom, email, pseudo Discord et motivation sont obligatoires.");
      return;
    }

    if (!payload.adultConfirmed || !payload.contactConsent || !payload.feedbackCommitment) {
      setError("Merci de confirmer la majorité, le consentement de contact et l’engagement de retour neutre.");
      return;
    }

    if (!endpointConfigured) {
      setError(beta.unavailable);
      return;
    }

    setSubmitState("submitting");

    try {
      const response = await fetch(links.betaFormEndpoint, {
        method: "POST",
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Form endpoint returned ${response.status}`);
      }

      setSubmitState("success");
      onSubmitted();
    } catch {
      setSubmitState("error");
      setError("La candidature n’a pas pu être envoyée. Réessaie dans quelques instants.");
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:items-center sm:p-6"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          role="presentation"
          onMouseDown={onClose}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="beta-modal-title"
            aria-describedby="beta-modal-description"
            className="data-panel max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-lg p-5 sm:p-6"
            initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
              <aside className="dark-data-panel relative overflow-hidden rounded-lg p-6 text-white">
                <div className="pitch-map absolute inset-4 opacity-20" />
                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-lg bg-cyan-300 px-3 py-2 text-xs font-black uppercase text-slate-950">
                      <Gift className="h-4 w-4" aria-hidden="true" />
                      {beta.badge}
                    </span>
                    <button
                      ref={closeButtonRef}
                      type="button"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.08] text-white transition hover:bg-white/[0.14]"
                      onClick={onClose}
                      aria-label="Fermer l’invitation bêta"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>

                  <h2 id="beta-modal-title" className="mt-8 text-balance text-3xl font-black leading-tight sm:text-4xl">
                    {beta.title}
                  </h2>
                  <p id="beta-modal-description" className="mt-4 text-sm leading-7 text-slate-300">
                    {beta.subtitle}
                  </p>

                  <div className="mt-6 grid gap-3">
                    {["All Access offert pendant 1 mois", "Retour d’expérience attendu", "Sélection manuelle des profils"].map((item) => (
                      <div key={item} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.08] p-3 text-sm font-bold text-slate-100">
                        <CheckCircle2 className="h-4 w-4 text-cyan-200" aria-hidden="true" />
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-lg border border-cyan-200/20 bg-cyan-200/10 p-4">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="text-xs font-black uppercase text-cyan-200">Places bêta</p>
                        <p className="mt-1 text-sm font-bold text-slate-200">Testeurs actuellement retenus</p>
                      </div>
                      <p className="text-3xl font-black text-white" aria-label={`${beta.currentTesters} testeurs sur ${beta.totalTesterPlaces} places`}>
                        {beta.currentTesters}
                        <span className="text-base font-black text-cyan-200">/{beta.totalTesterPlaces}</span>
                      </p>
                    </div>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300"
                        style={{ width: `${(beta.currentTesters / beta.totalTesterPlaces) * 100}%` }}
                      />
                    </div>
                    <p className="mt-3 text-xs font-bold leading-5 text-slate-300">
                      Les candidatures restantes sont étudiées manuellement pour garder une bêta utile et active.
                    </p>
                  </div>

                  <div className="mt-6 rounded-lg border border-emerald-300/20 bg-emerald-300/10 p-4 text-sm leading-6 text-emerald-50">
                    <LockKeyhole className="mb-2 h-5 w-5 text-emerald-200" aria-hidden="true" />
                    {beta.feedbackCommitment}
                  </div>
                </div>
              </aside>

              <form onSubmit={onSubmit} className="space-y-5 rounded-lg border border-slate-200 bg-white/72 p-4 sm:p-5">
                {submitState === "success" ? (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-5 text-emerald-950">
                    <Sparkles className="mb-3 h-6 w-6 text-emerald-700" aria-hidden="true" />
                    <h3 className="text-xl font-black">Candidature envoyée</h3>
                    <p className="mt-2 text-sm leading-6">{beta.success}</p>
                    <button
                      type="button"
                      className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-slate-950 px-4 py-3 text-sm font-extrabold text-white"
                      onClick={onClose}
                    >
                      Fermer
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="grid gap-2 text-sm font-bold text-slate-700" htmlFor={fieldIds.name}>
                        {beta.fields.name} *
                        <input id={fieldIds.name} name="name" required className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-signal-blue focus:ring-4 focus:ring-blue-100" aria-describedby="beta-required-hint" />
                      </label>
                      <label className="grid gap-2 text-sm font-bold text-slate-700" htmlFor={fieldIds.email}>
                        {beta.fields.email} *
                        <input id={fieldIds.email} name="email" type="email" required className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-signal-blue focus:ring-4 focus:ring-blue-100" aria-describedby="beta-required-hint" />
                      </label>
                    </div>

                    <label className="grid gap-2 text-sm font-bold text-slate-700" htmlFor={fieldIds.discord}>
                      {beta.fields.discord} *
                      <input id={fieldIds.discord} name="discord" required placeholder="ex: pseudo#0000 ou @pseudo" className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-signal-blue focus:ring-4 focus:ring-blue-100" aria-describedby="beta-required-hint" />
                    </label>

                    <div>
                      <p className="text-sm font-black text-slate-800">{beta.fields.competitions}</p>
                      <p className="mt-1 text-xs font-bold leading-5 text-slate-500">{beta.accessNote}</p>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {beta.competitions.map((competition) => (
                          <label
                            key={competition}
                            className={`flex cursor-not-allowed items-center gap-3 rounded-lg border px-3 py-2 text-sm font-bold ${
                              competition === "All Access"
                                ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                                : "border-slate-200 bg-slate-50 text-slate-400"
                            }`}
                          >
                            <input
                              type="radio"
                              name="betaAccess"
                              className="h-4 w-4 border-slate-300 text-signal-blue"
                              checked={competition === "All Access"}
                              disabled
                              readOnly
                            />
                            {competition}
                          </label>
                        ))}
                      </div>
                    </div>

                    <label className="grid gap-2 text-sm font-bold text-slate-700" htmlFor={fieldIds.usage}>
                      {beta.fields.usage}
                      <select id={fieldIds.usage} name="usage" className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-signal-blue focus:ring-4 focus:ring-blue-100">
                        {beta.usages.map((usage) => (
                          <option key={usage} value={usage}>
                            {usage}
                          </option>
                        ))}
                      </select>
                    </label>

                    <div>
                      <p className="text-sm font-black text-slate-800">{beta.fields.expectations}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {beta.expectations.map((expectation) => (
                          <label key={expectation} className="flex items-center gap-2 rounded-lg border border-cyan-100 bg-cyan-50 px-3 py-2 text-sm font-bold text-slate-700">
                            <input
                              type="checkbox"
                              className="h-4 w-4 rounded border-slate-300 text-signal-blue"
                              checked={selectedExpectations.includes(expectation)}
                              onChange={() => toggleValue(expectation, selectedExpectations, setSelectedExpectations)}
                            />
                            {expectation}
                          </label>
                        ))}
                      </div>
                    </div>

                    <label className="grid gap-2 text-sm font-bold text-slate-700" htmlFor={fieldIds.message}>
                      {beta.fields.message} *
                      <textarea
                        id={fieldIds.message}
                        name="message"
                        rows={3}
                        required
                        placeholder="Explique ce que tu veux observer, tester ou remonter pendant le mois All Access offert."
                        className="resize-none rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-signal-blue focus:ring-4 focus:ring-blue-100"
                        aria-describedby="beta-required-hint"
                      />
                    </label>

                    <div className="space-y-3">
                      <label className="flex items-start gap-3 text-sm font-bold text-slate-700" htmlFor={fieldIds.adult}>
                        <input id={fieldIds.adult} name="adultConfirmed" type="checkbox" required className="mt-1 h-4 w-4 rounded border-slate-300 text-signal-blue" />
                        Je confirme être majeur.
                      </label>
                      <label className="flex items-start gap-3 text-sm font-bold text-slate-700" htmlFor={fieldIds.consent}>
                        <input id={fieldIds.consent} name="contactConsent" type="checkbox" required className="mt-1 h-4 w-4 rounded border-slate-300 text-signal-blue" />
                        J’accepte d’être contacté par email ou Discord au sujet de la bêta fermée.
                      </label>
                      <label className="flex items-start gap-3 text-sm font-bold text-slate-700" htmlFor={fieldIds.feedback}>
                        <input id={fieldIds.feedback} name="feedbackCommitment" type="checkbox" required className="mt-1 h-4 w-4 rounded border-slate-300 text-signal-blue" />
                        Je m’engage à fournir un retour d’expérience neutre, factuel et utile pour améliorer FootLumen.
                      </label>
                    </div>

                    <p id="beta-required-hint" className="text-xs font-bold text-slate-500">
                      Les champs marqués d’un astérisque sont obligatoires.
                    </p>

                    {!endpointConfigured ? (
                      <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-bold leading-6 text-amber-950">{beta.unavailable}</p>
                    ) : null}

                    {error ? (
                      <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-bold leading-6 text-red-800" role="alert">
                        {error || requiredError}
                      </p>
                    ) : null}

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <button
                        type="submit"
                        disabled={!endpointConfigured || submitState === "submitting"}
                        className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-3 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
                        aria-label={beta.submitCta}
                      >
                        {submitState === "submitting" ? "Envoi en cours..." : beta.submitCta}
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-extrabold text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-200 hover:text-slate-950"
                        onClick={onClose}
                      >
                        {beta.laterCta}
                      </button>
                    </div>
                  </>
                )}
              </form>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
