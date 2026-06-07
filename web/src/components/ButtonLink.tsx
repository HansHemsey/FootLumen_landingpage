import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { isExternalUrl } from "../config/links";

type ButtonLinkProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "ghost" | "dark";
  icon?: ReactNode;
  className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children" | "className">;

const variants = {
  primary:
    "bg-slate-950 text-white shadow-glow hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-signal-blue",
  secondary:
    "border border-slate-200 bg-white/80 text-slate-950 shadow-lift hover:-translate-y-0.5 hover:border-signal-cyan hover:bg-white",
  ghost: "border border-transparent text-slate-700 hover:bg-white/70 hover:text-slate-950",
  dark: "bg-signal-blue text-white shadow-glow hover:-translate-y-0.5 hover:bg-blue-700"
};

export default function ButtonLink({ children, href, variant = "primary", icon, className = "", ...props }: ButtonLinkProps) {
  const external = isExternalUrl(href);

  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-extrabold transition duration-200 ${variants[variant]} ${className}`}
      target={external ? "_blank" : props.target}
      rel={external ? "noopener noreferrer" : props.rel}
      {...props}
    >
      {icon}
      <span>{children}</span>
      {!icon ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
    </a>
  );
}
