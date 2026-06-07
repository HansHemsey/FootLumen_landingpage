import { MessageCircle } from "lucide-react";
import { linkOrFallback, links } from "../config/links";
import { site } from "../config/site";

export default function Footer() {
  const discordHref = linkOrFallback(links.discordInvite, "/#discord");

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-sm font-black text-slate-950">SP</span>
            <span className="text-lg font-black">{site.name}</span>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">{site.footer.description}</p>
          <a
            href={discordHref}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-extrabold text-slate-950"
            target={discordHref.startsWith("http") ? "_blank" : undefined}
            rel={discordHref.startsWith("http") ? "noopener noreferrer" : undefined}
            aria-label="Rejoindre le Discord gratuit Soccer Pronos"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Rejoindre le Discord
          </a>
        </div>

        <div className="grid gap-3 text-sm sm:grid-cols-2 lg:justify-self-end">
          {site.footer.links.map((link) => {
            const href = link.label === "Discord" ? discordHref : link.href;
            const external = href.startsWith("http");

            return (
            <a
              key={link.href}
              href={href}
              className="font-bold text-slate-300 transition hover:text-white"
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              {link.label}
            </a>
          );
          })}
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs leading-5 text-slate-400">
        <p>{site.footer.notice}</p>
      </div>
    </footer>
  );
}
