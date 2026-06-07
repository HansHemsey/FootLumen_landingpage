import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { trackEvent, type TrackingEvent } from "../analytics/tracking";
import { isExternalUrl } from "../config/links";

type ButtonLinkProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "ghost" | "dark";
  icon?: ReactNode;
  className?: string;
  trackingEvent?: TrackingEvent;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children" | "className">;

const variants = {
  primary:
    "bg-signal-blue text-white shadow-glow hover:-translate-y-0.5 hover:bg-[#0A244A] focus-visible:outline-signal-cyan",
  secondary:
    "border border-cyan-100 bg-white/80 text-signal-blue shadow-lift hover:-translate-y-0.5 hover:border-signal-cyan hover:bg-white",
  ghost: "border border-transparent text-slate-700 hover:bg-white/70 hover:text-slate-950",
  dark: "bg-signal-cyan text-[#0A244A] shadow-glow hover:-translate-y-0.5 hover:bg-[#27C77A]"
};

export default function ButtonLink({ children, href, variant = "primary", icon, className = "", trackingEvent, onClick, ...props }: ButtonLinkProps) {
  const external = isExternalUrl(href);

  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-extrabold transition duration-200 ${variants[variant]} ${className}`}
      target={external ? "_blank" : props.target}
      rel={external ? "noopener noreferrer" : props.rel}
      onClick={(event) => {
        if (trackingEvent) {
          trackEvent(trackingEvent, { href });
        } else if (external) {
          trackEvent("outbound_click", { href });
        }
        onClick?.(event);
      }}
      {...props}
    >
      {icon}
      <span>{children}</span>
      {!icon ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
    </a>
  );
}
