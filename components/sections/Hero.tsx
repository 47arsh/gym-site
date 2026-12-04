import Image from "next/image";
import { site } from "@/config/site";
import { freeTrialUrl } from "@/lib/links";
import { ArrowRight, WhatsApp } from "@/components/ui/Icons";

export function Hero() {
  const words = site.hero.headline.trim().split(/\s+/);
  const lastWord = words.pop();
  const firstLine = words.join(" ");

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-72px)] items-end overflow-hidden border-b border-line"
    >
      <Image
        src={site.hero.image}
        alt={`${site.name} member training in the gym`}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[64%_center]"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/80 to-night/15"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/10 to-night/35"
        aria-hidden="true"
      />

      <div className="shell w-full pb-28 pt-24 sm:pb-16 lg:pb-20">
        <div className="max-w-4xl motion-safe:animate-fade-up">
          <p className="eyebrow">
            Coach-led training in {site.city}
          </p>

          <h1
            id="hero-heading"
            className="display mt-6 max-w-[11ch] text-[clamp(3.6rem,10.5vw,8.75rem)] text-ink"
          >
            {firstLine && (
              <>
                {firstLine}
                {" "}
              </>
            )}
            <span className="text-accent">{lastWord}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-ink/80 sm:text-lg sm:leading-8">
            {site.hero.subline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={freeTrialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto"
            >
              <WhatsApp className="h-4 w-4" />
              Book free trial
            </a>
            {site.plans.length > 0 && (
              <a href="#plans" className="btn-outline w-full sm:w-auto">
                View plans
                <ArrowRight className="h-4 w-4" />
              </a>
            )}
          </div>

          {site.programs.length > 0 && (
            <ul className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/55">
              {site.programs.map((program, index) => (
                <li key={program.title} className="flex items-center gap-5">
                  {index > 0 && (
                    <span
                      className="h-1 w-1 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  )}
                  {program.title}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div
        className="absolute bottom-16 right-8 hidden items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-ink/45 lg:flex"
        aria-hidden="true"
      >
        <span className="h-14 w-px bg-ink/25" />
        Scroll
      </div>
    </section>
  );
}
