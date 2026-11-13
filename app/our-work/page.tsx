import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import CtaBand from "../../components/CtaBand";
import WorkGallery from "../../components/WorkGallery";
import ShowroomVideo from "../../components/ShowroomVideo";

export const metadata: Metadata = {
  title: "Our Work | Nyarumba Outfitters",
  description:
    "Handbags, shirts, school wear and tracksuits from Nyarumba Outfitters at Crescent Business Stalls, Uhuru Market, Nairobi.",
};

export default function OurWorkPage() {
  return (
    <main>
      <PageHero
        eyebrow="OUR WORK"
        title="Made at our workshop"
        intro="A look at the bags, shirts, school wear and tracksuits you will find at our shop in Uhuru Market."
      />
      <section className="mx-auto max-w-6xl px-5 py-10">
        <WorkGallery />
      </section>

      <section className="border-y border-gold/20 bg-panel">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center">
          <h2 className="font-display text-3xl">Behind the scenes</h2>
          <p className="mx-auto mb-8 mt-3 max-w-md text-muted">
            Watch our tailors at work: sewing a school uniform and pressing shirts.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            <ShowroomVideo
              src="/video/making-uniform.mp4"
              poster="/video/making-uniform-poster.jpg"
              label="A tailor sewing a green school uniform with a badge"
            />
            <ShowroomVideo
              src="/video/pressing-shirts.mp4"
              poster="/video/pressing-shirts-poster.jpg"
              label="Pressing and finishing school shirts with bow ties"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 text-center">
        <h2 className="font-display text-3xl">Take a tour of the shop</h2>
        <p className="mx-auto mb-8 mt-3 max-w-md text-muted">
          A short walk through our shelves at Crescent Business Stalls, Uhuru Market, Shop B12.
        </p>
        <ShowroomVideo />
      </section>

      <CtaBand
        title="Want something like this made for you?"
        text="Tell us what you have in mind and we will send you a clear quote."
      />
    </main>
  );
}
