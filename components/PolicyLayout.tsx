import PageHero from "./PageHero";

export default function PolicyLayout({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        intro={`Last updated: ${updated}`}
      />
      <article className="mx-auto max-w-3xl space-y-4 px-5 pb-20 pt-6 text-muted [&_a]:text-gold [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-ivory [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
        {children}
      </article>
    </main>
  );
}
