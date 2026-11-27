import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { photos, type Photo } from "@/lib/images";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { programmes, siteConfig } from "@/lib/site";
import Placeholder from "@/components/Placeholder";



export const metadata: Metadata = {
  title: "Academics",
  description: `Explore the nursery, kindergarten and primary programmes at ${siteConfig.name}, Kumasi.`,
};


// Clubs shown on this page. Add a `photo` (from lib/images.ts) when you have one;
// without it, a placeholder block is shown.
const clubs: { title: string; text: string; photo?: Photo; alt?: string; position?: string }[] = [
  {
    title: "Cadet",
    text: "Pupils learn discipline, teamwork and leadership, and take pride in representing their school.",
  },
  {
    title: "Football Team",
    text: "Pupils who love the game train together, learn fair play and play with team spirit.",
    photo: photos.footballTeam,
    alt: "Edisam pupils in football kits gathered together on the pitch",
    position: "50% 50%",
  },
  {
    title: "Spelling Bee",
    text: "Friendly competitions that build vocabulary, spelling and the confidence to speak up in front of others.",
  },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        crumb="Academics"
        title="Academics"
        subtitle="A balanced education that builds strong minds, good character and a love of learning."
      />

      {/* Approach */}
      <section className="py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading align="left" eyebrow="Our Approach" title="Learning that is joyful and rigorous" />
            <p className="-mt-6 leading-relaxed text-brown-700">
              We follow Ghana&apos;s national curriculum and enrich it with
              hands-on activities, creative arts, computing and character
              education. Small classes let teachers notice each child&apos;s
              strengths and give extra support where it is needed.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-lg">
              <Image
                src={photos.boysRedKits.src}
                alt="A line of Edisam pupils in red PE kits lined up against a pink wall"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Levels */}
      <section className="bg-cream-100 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Levels" title="From First Steps through JHS 1" />
          <div className="grid gap-6 md:grid-cols-3">
            {programmes.map((p, i) => (
              <Reveal key={p.title} delay={i * 100}>
                <article className="h-full rounded-3xl border border-brown-100 bg-white p-7 shadow-sm">
                  <div className="text-4xl">{p.icon}</div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-maroon-800">{p.title}</h3>
                  <p className="text-xs font-bold uppercase tracking-widest text-brown-500">{p.ages}</p>
                  <p className="mt-3 text-sm leading-relaxed text-brown-700">{p.blurb}</p>
                  <h4 className="mb-2 mt-5 text-sm font-bold text-maroon-800">Subjects</h4>
                  <ul className="space-y-1.5 text-sm text-brown-700">
                    {p.subjects.map((s) => (
                      <li key={s} className="flex items-center gap-2">
                        <span className="text-brown-500">•</span> {s}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

            {/* Clubs & Activities */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Clubs & Activities"
            title="Activities children love"
            text="Beyond the classroom, pupils grow through teamwork, discipline and friendly competition."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {clubs.map((c, i) => (
              <Reveal key={c.title} delay={i * 100}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-brown-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  {c.photo ? (
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={c.photo.src}
                        alt={c.alt ?? c.title}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover"
                        style={{ objectPosition: c.position }}
                      />
                    </div>
                  ) : (
                    <Placeholder label={c.title} className="aspect-[4/3] w-full" />
                  )}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-maroon-800">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brown-700">{c.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
