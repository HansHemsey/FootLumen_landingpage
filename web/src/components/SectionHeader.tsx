type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeader({ eyebrow, title, description, align = "center" }: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-3xl`}>
      {eyebrow ? <p className="mb-3 text-sm font-bold uppercase text-signal-blue">{eyebrow}</p> : null}
      <h2 className="text-balance text-3xl font-black leading-tight text-slate-950 sm:text-4xl lg:text-5xl">{title}</h2>
      {description ? <p className="mt-5 text-pretty text-base leading-8 text-slate-600 sm:text-lg">{description}</p> : null}
    </div>
  );
}
