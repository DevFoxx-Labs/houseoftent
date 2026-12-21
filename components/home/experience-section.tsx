import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { IllustrativeTag, Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/ui/split-words";
import { experience, photos, SECTION_IDS } from "@/lib/content/home";

/** "Not a hotel" — what a Kalpvasi stay is (DESIGN.md §4.4). Text left, two offset photos right. */
export function ExperienceSection() {
  const [tent, river] = experience.photos.map((k) => photos[k]);
  return (
    <section id={SECTION_IDS.experience} aria-labelledby="experience-title" className="container-camp scroll-mt-20 py-14 md:py-20">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-6">
          <Eyebrow rule>{experience.eyebrow}</Eyebrow>
          <h2
            id="experience-title"
            className="mt-3 font-serif text-[clamp(1.875rem,3.4vw,2.75rem)] leading-[1.1] font-bold text-balance text-ink"
          >
            <SplitWords text={experience.title} />
          </h2>
          <div className="mt-5 space-y-4 text-[1rem] leading-relaxed text-ink-muted">
            {experience.paragraphs.map((p, i) => (
              <p key={i} className="ht-rise">
                <InlineText text={p} />
              </p>
            ))}
          </div>
          <ul className="mt-6 space-y-2.5">
            {experience.points.map((pt) => (
              <li key={pt} className="ht-rise flex gap-2.5 text-[0.9375rem] text-ink">
                <Icon icon={CheckmarkCircle02Icon} size={20} className="mt-0.5 shrink-0 text-accent-icon" />
                {pt}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative grid grid-cols-5 gap-4 lg:col-span-6">
          <figure className="ht-tilt relative col-span-3 aspect-[4/5] overflow-hidden rounded-xl shadow-[0_12px_32px_-14px_rgb(42_26_16/0.45)]">
            <span className="ht-img-parallax absolute inset-0">
              <Photo slot={tent} sizes="(min-width: 1024px) 28vw, 60vw" />
            </span>
            <IllustrativeTag slot={tent} />
          </figure>
          <figure className="ht-tilt relative col-span-2 mt-16 aspect-[3/4] overflow-hidden rounded-xl shadow-[0_12px_32px_-14px_rgb(42_26_16/0.45)]">
            <span className="ht-img-parallax absolute inset-0">
              <Photo slot={river} sizes="(min-width: 1024px) 19vw, 40vw" />
            </span>
            <IllustrativeTag slot={river} />
          </figure>
        </div>
      </div>
    </section>
  );
}
