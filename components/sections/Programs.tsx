import Image from "next/image";
import { site } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/ui/Icons";

export function Programs() {
  return (
    <section id="programs" className="section scroll-mt-20 border-b border-line">
      <div className="shell">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 className="section-title mt-5">Train with intent.</h2>
          </div>
          <p className="body-copy max-w-sm sm:text-right">
            Four ways in, one standard: coaching that meets you where you are
            and keeps raising the bar.
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {site.programs.map((program, index) => (
            <li key={program.title}>
              <Reveal delay={index * 0.06}>
                <a
                  href="#plans"
                  aria-label={`${program.title} — see plans`}
                  className="group relative block overflow-hidden rounded-card border border-line bg-surface transition duration-300 ease-out hover:-translate-y-1 hover:border-accent/50"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={program.image}
                      alt={`${program.title} training at ${site.name}`}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-700 ease-out group-hover:scale-105 [filter:saturate(0.85)_contrast(1.05)_brightness(0.82)]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute left-4 top-4 font-display text-sm text-ink/70">
                      0{index + 1}
                    </span>
                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-night/40 text-ink backdrop-blur transition duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-night">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="display text-2xl text-ink transition group-hover:text-accent">
                      {program.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {program.oneLine}
                    </p>
                  </div>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
