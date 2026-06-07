import BackToHomeLink from "./BackToHomeLink";

type LegalPageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function LegalPageHeader({ eyebrow, title, description }: LegalPageHeaderProps) {
  return (
    <header className="mb-8">
      <BackToHomeLink />
      <p className="mt-8 text-sm font-black uppercase text-signal-blue">{eyebrow}</p>
      <h1 className="mt-3 text-balance text-4xl font-black text-slate-950 sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-pretty text-base leading-8 text-slate-600">{description}</p>
    </header>
  );
}
