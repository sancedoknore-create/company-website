type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  nowrapTitle?: boolean;
};

export function SectionHeading({ eyebrow, title, description, nowrapTitle = false }: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-5xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">{eyebrow}</p>
      <h2 className={`mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl ${nowrapTitle ? "whitespace-nowrap" : ""}`}>{title}</h2>
      <div className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
      {description ? <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">{description}</p> : null}
    </div>
  );
}
