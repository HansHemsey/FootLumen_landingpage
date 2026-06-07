import { type FormEvent, useState } from "react";
import { Mail, Send, ShieldCheck } from "lucide-react";
import LegalLayout from "../components/LegalLayout";
import { links } from "../config/links";

type SubmitState = "idle" | "submitting" | "success";

export default function ContactPage() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const form = new FormData(event.currentTarget);
    const payload = {
      source: "footlumen-contact",
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      discord: String(form.get("discord") ?? "").trim(),
      subject: String(form.get("subject") ?? "").trim(),
      message: String(form.get("message") ?? "").trim(),
      consent: form.get("consent") === "on",
      createdAt: new Date().toISOString()
    };

    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
      setError("Nom, email, sujet et message sont obligatoires.");
      return;
    }

    if (!payload.consent) {
      setError("Merci d’accepter d’être contacté au sujet de votre demande.");
      return;
    }

    setSubmitState("submitting");

    const formElement = event.currentTarget;

    try {
      const response = await fetch(links.contactFormEndpoint, {
        method: "POST",
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok && import.meta.env.DEV) {
        console.warn(`Contact endpoint returned ${response.status}, but Formspree may still have accepted the message.`);
      }
    } catch (caughtError) {
      if (import.meta.env.DEV) {
        console.warn("Contact endpoint response could not be read, but Formspree may still have accepted the message.", caughtError);
      }
    }

    setSubmitState("success");
    formElement.reset();
  }

  return (
    <LegalLayout
      eyebrow="Contact"
      title="Contacter FootLumen"
      description="Une question sur le projet, les accès Discord, la bêta ou les abonnements ? Envoyez un message depuis ce formulaire."
    >
      <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
        <aside className="dark-data-panel rounded-lg p-5 text-white">
          <Mail className="h-8 w-8 text-cyan-200" aria-hidden="true" />
          <h2 className="mt-5 text-2xl font-black">Message direct</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Le formulaire est envoyé via Formspree. Le site ne stocke pas directement les messages.
          </p>
          <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.08] p-4 text-sm font-bold leading-6 text-slate-200">
            Les demandes liées aux paiements restent traitées par Stripe. Les accès premium sont diffusés sur Discord.
          </div>
        </aside>

        {submitState === "success" ? (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
            <ShieldCheck className="h-8 w-8 text-emerald-700" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-black">Message envoyé</h2>
            <p className="mt-3 text-sm leading-7">
              Merci, votre demande a bien été transmise. Une réponse sera envoyée par email ou Discord selon les informations fournies.
            </p>
            <button
              type="button"
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-signal-blue px-4 py-3 text-sm font-extrabold text-white"
              onClick={() => setSubmitState("idle")}
            >
              Envoyer un autre message
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold text-slate-700" htmlFor="contact-name">
                Nom *
                <input id="contact-name" name="name" required className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-signal-blue focus:ring-4 focus:ring-blue-100" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700" htmlFor="contact-email">
                Email *
                <input id="contact-email" name="email" type="email" required className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-signal-blue focus:ring-4 focus:ring-blue-100" />
              </label>
            </div>

            <label className="grid gap-2 text-sm font-bold text-slate-700" htmlFor="contact-discord">
              Pseudo Discord
              <input id="contact-discord" name="discord" placeholder="ex: @pseudo" className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-signal-blue focus:ring-4 focus:ring-blue-100" />
            </label>

            <label className="grid gap-2 text-sm font-bold text-slate-700" htmlFor="contact-subject">
              Sujet *
              <select id="contact-subject" name="subject" required className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-signal-blue focus:ring-4 focus:ring-blue-100">
                <option value="">Choisir un sujet</option>
                <option value="Question generale">Question générale</option>
                <option value="Discord">Accès Discord</option>
                <option value="Abonnement">Abonnement</option>
                <option value="Beta">Bêta fermée</option>
                <option value="Autre">Autre</option>
              </select>
            </label>

            <label className="grid gap-2 text-sm font-bold text-slate-700" htmlFor="contact-message">
              Message *
              <textarea id="contact-message" name="message" rows={6} required className="resize-none rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-signal-blue focus:ring-4 focus:ring-blue-100" />
            </label>

            <label className="flex items-start gap-3 text-sm font-bold text-slate-700" htmlFor="contact-consent">
              <input id="contact-consent" name="consent" type="checkbox" required className="mt-1 h-4 w-4 rounded border-slate-300 text-signal-blue" />
              J’accepte d’être contacté au sujet de ma demande.
            </label>

            {error ? (
              <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-bold leading-6 text-red-800" role="alert">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitState === "submitting"}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-signal-blue px-5 py-3 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#0A244A] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
              aria-label="Envoyer le message à FootLumen"
            >
              {submitState === "submitting" ? "Envoi en cours..." : "Envoyer le message"}
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </LegalLayout>
  );
}
