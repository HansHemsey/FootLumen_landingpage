import { useState } from "react";
import { Mail, Menu, MessageCircle, X } from "lucide-react";
import { navItems } from "../config/content";
import { linkOrFallback, links } from "../config/links";
import ButtonLink from "./ButtonLink";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const discordHref = linkOrFallback(links.discordInvite, "/discord");

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-100/80 bg-white/[0.86] backdrop-blur-xl">
      <a href="#main-content" className="skip-link">
        Aller au contenu
      </a>
      <nav className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Navigation principale">
        <a href="/" className="flex items-center gap-3 font-black text-slate-950" aria-label="Accueil FootLumen">
          <img src="/brand/symbol.svg" alt="" className="h-10 w-10 shrink-0 sm:hidden" aria-hidden="true" />
          <img src="/brand/logo-horizontal.svg" alt="FootLumen" className="hidden h-9 w-auto sm:block" width="190" height="36" />
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="rounded-lg px-4 py-2 text-sm font-bold text-slate-600 transition hover:bg-cyan-50 hover:text-slate-950">
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink
            href="/contact"
            variant="ghost"
            icon={<Mail className="h-4 w-4" aria-hidden="true" />}
            aria-label="Contacter FootLumen"
          >
            Contact
          </ButtonLink>
          <ButtonLink
            href={discordHref}
            variant="secondary"
            icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
            aria-label="Rejoindre le Discord gratuit FootLumen"
            trackingEvent="click_discord"
          >
            Discord gratuit
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-950 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Ouvrir le menu"
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      {open ? (
        <div id="mobile-menu" className="border-t border-slate-100 bg-white p-4 lg:hidden">
          <div className="grid gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-100"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <ButtonLink
              href="/contact"
              variant="secondary"
              icon={<Mail className="h-4 w-4" aria-hidden="true" />}
              className="mt-2"
              aria-label="Contacter FootLumen"
            >
              Contact
            </ButtonLink>
            <ButtonLink
              href={discordHref}
              variant="primary"
              icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
              className="mt-2"
              aria-label="Rejoindre le Discord gratuit FootLumen"
              trackingEvent="click_discord"
            >
              Discord gratuit
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
