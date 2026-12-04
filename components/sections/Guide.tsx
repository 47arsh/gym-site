import { site } from "@/config/site";
import { guideContent, guideHighlights } from "@/content/guide";
import { Check, Download } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function Guide() {
  return (
    <section
      id="guide"
      className="section scroll-mt-20 border-b border-line bg-surface/25"
    >
      <div className="shell grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <div className="relative mx-auto w-full max-w-[330px]">
            <div
              className="absolute -inset-3 -z-10 rounded-[14px] border border-accent/20"
              aria-hidden="true"
            />
            <div className="relative aspect-[3/4] overflow-hidden rounded-[8px] border border-line bg-night p-7 shadow-2xl shadow-black/50">
              <div
                className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-accent/20"
                aria-hidden="true"
              />
              <div
                className="absolute -right-6 top-24 h-32 w-32 rounded-full border border-accent/10"
                aria-hidden="true"
              />
              <div
                className="absolute left-0 top-0 h-1 w-full bg-accent"
                aria-hidden="true"
              />

              <div className="flex h-full flex-col">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
                  {site.name}
                </p>

                <div className="mt-auto">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    {guideContent.eyebrow}
                  </p>
                  <p className="display mt-3 text-5xl leading-[0.92] text-ink">
                    {site.guide.title}
                  </p>
                  <div className="mt-6 h-px w-full bg-line" />
                  <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-muted">
                    <span>{guideContent.trackerWeeks.length} weeks</span>
                    <span>{guideContent.days.length} days / week</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 rounded-[4px] bg-accent px-3 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-night">
              Free PDF
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="eyebrow">No sign-up</p>
          <h2 className="section-title mt-5">Start with a plan, not a guess.</h2>
          <p className="body-copy mt-5 max-w-xl">
            A short, practical guide for your first month of training. Take it
            to the gym, tick off the sessions and keep the focus on form.
          </p>

          <ul className="mt-8 space-y-4">
            {guideHighlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-[15px] leading-6 text-ink/85"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Check className="h-3 w-3" />
                </span>
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <a
              href={site.guide.filePath}
              download
              className="btn-primary w-full sm:w-auto"
            >
              <Download className="h-4 w-4" />
              Download free PDF
            </a>
            <p className="text-xs uppercase tracking-[0.14em] text-muted">
              Direct download · no email required
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
