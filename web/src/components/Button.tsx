import type { ButtonHTMLAttributes, ReactNode } from "react";
import ButtonLink from "./ButtonLink";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "dark";
  icon?: ReactNode;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variants = {
  primary: "bg-slate-950 text-white shadow-glow hover:-translate-y-0.5 hover:bg-slate-800",
  secondary: "border border-slate-200 bg-white/80 text-slate-950 shadow-lift hover:-translate-y-0.5 hover:bg-white",
  ghost: "border border-transparent text-slate-700 hover:bg-white/70 hover:text-slate-950",
  dark: "bg-signal-blue text-white shadow-glow hover:-translate-y-0.5 hover:bg-blue-700"
};

export default function Button({
  children,
  href,
  variant = "primary",
  icon,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  if (href) {
    return (
      <ButtonLink href={href} variant={variant} icon={icon} className={className}>
        {children}
      </ButtonLink>
    );
  }

  return (
    <button
      type={type}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-extrabold transition duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {icon}
      <span>{children}</span>
    </button>
  );
}
