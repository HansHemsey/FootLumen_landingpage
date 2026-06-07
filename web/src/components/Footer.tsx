import { MessageCircle } from "lucide-react";
import { linkOrFallback, links } from "../config/links";

const legalLinks = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Confidentialité", href: "/confidentialite" },
  { label: "Jeu responsable", href: "/jeu-responsable" },
  { label: "Conditions d’utilisation", href: "/conditions-utilisation" }
];

export default function Footer() {
  const discordHref = linkOrFallback(links.discordInvite, "/#discord");

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-sm font-black text-slate-950">SP</span>
            <span className="text-lg font-black">Soccer Pronos</span>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
            Plateforme d’analyse football probabiliste publiée principalement sur Discord. Les contenus premium sont réservés aux abonnés.
          </p>
          <a href={discordHref} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-extrabold text-slate-950">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Rejoindre le Discord
          </a>
        </div>

        <div className="grid gap-3 text-sm sm:grid-cols-2 lg:justify-self-end">
          {legalLinks.map((link) => (
            <a key={link.href} href={link.href} className="font-bold text-slate-300 transition hover:text-white">
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs leading-5 text-slate-400">
        <p>Service réservé aux personnes majeures. Les analyses restent probabilistes et ne garantissent jamais l’issue d’un match.</p>
      </div>
    </footer>
  );
}
