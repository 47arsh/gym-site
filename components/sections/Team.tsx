import Image from "next/image";
import { site } from "@/config/site";
import { ArrowUpRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function Team() {
  return (
    <section id="team" className="section scroll-mt-20 border-b border-line">
      <div className="shell">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">The team</p>
            <h2 className="section-title mt-5">
              Coaches who care about the details.
            </h2>
          </div>
          <p className="body-copy max-w-sm sm:text-right">
            Experienced, approachable and on the floor with you — not behind a
            desk.
          </p>
        </Reveal>

        {site.trainers.length > 0 && (
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {site.trainers.map((trainer, index) => (
              <li key={trainer.name}>
                <Reveal delay={index * 0.06}>
                  <article className="group">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-card border border-line bg-surface">
                      <Image
                        src={trainer.image}
                        alt={`${trainer.name}, ${trainer.role}`}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition duration-700 ease-out group-hover:scale-[1.03] [filter:saturate(0.85)_contrast(1.05)_brightness(0.86)]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-night/75 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-accent transition duration-500 group-hover:scale-x-100" />
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="display text-2xl text-ink">
                          {trainer.name}
                        </h3>
                        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                          {trainer.role}
                        </p>
                      </div>
                      <span className="mt-1 text-muted/40">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        )}

        {site.gallery.length > 0 && (
          <div className="mt-14 border-t border-line pt-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
                Inside the gym
              </h3>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/70 transition hover:text-accent"
              >
                More on Instagram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {site.gallery.map((image, index) => (
                <li key={image.src}>
                  <Reveal delay={index * 0.04}>
                    <div className="group relative aspect-square overflow-hidden rounded-[6px] border border-line bg-surface">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                        className="object-cover transition duration-700 ease-out group-hover:scale-105 [filter:saturate(0.8)_contrast(1.04)_brightness(0.8)]"
                      />
                      <div
                        className="absolute inset-0 bg-night/10 transition group-hover:bg-night/0"
                        aria-hidden="true"
                      />
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
