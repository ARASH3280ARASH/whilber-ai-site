type PageHeroProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
};

export function PageHero({ title, subtitle, eyebrow }: PageHeroProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-bl from-white via-slate-50 to-teal-50 px-6 py-12 shadow-sm md:px-10 md:py-16">
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl"
        aria-hidden
      />
      {eyebrow ? (
        <p className="text-sm font-semibold text-teal-700">{eyebrow}</p>
      ) : null}
      <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
