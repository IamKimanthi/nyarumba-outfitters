export default function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-6 pt-14">
      <p className="text-sm tracking-[0.3em] text-gold">{eyebrow}</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl">{title}</h1>
      <div className="mt-3 h-[3px] w-16 bg-gradient-to-r from-gold from-70% to-brand-red to-70%" />
      <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p>
    </section>
  );
}
