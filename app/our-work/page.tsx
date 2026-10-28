import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import CtaBand from "../../components/CtaBand";
import WorkGallery from "../../components/WorkGallery";

export const metadata: Metadata = {
  title: "Our Work | Nyarumba Outfitters",
  description:
    "See school uniforms, made-to-order outfits and clothing line pieces made by Nyarumba Outfitters in Nairobi.",
};

export default function OurWorkPage() {
  return (
    <main>
      <PageHero
        eyebrow="OUR WORK"
        title="Made at our workshop"
        intro="A look at the uniforms, outfits and pieces our tailors have made."
      />
      <section className="mx-auto max-w-6xl px-5 py-10">
        <WorkGallery />
      </section>
      <CtaBand
        title="Want something like this made for you?"
        text="Tell us what you have in mind and we will send you a clear quote."
      />
    </main>
  );
}
