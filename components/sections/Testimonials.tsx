import { publishedTestimonials, site } from "@/config/site";
import { QuoteMark } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <section id="stories" className="section scroll-mt-20 border-b border-line">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Member stories</p>
          <h2 className="section-title mt-5">Real work. Real words.</h2>
          <p className="body-copy mt-5">
            The best part of the job is watching people surprise themselves.
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-3">
          {publishedTestimonials.map((testimonial, index) => (
            <li key={`${testimonial.name}-${index}`}>
              <Reveal delay={index * 0.06} className="h-full">
                <figure className="flex h-full flex-col rounded-card border border-line bg-surface p-6">
                  <div className="flex items-start justify-between gap-4">
                    <QuoteMark className="h-7 w-7 text-accent/80" />
                    {site.demoMode && testimonial.sample && (
                      <span className="rounded-[4px] border border-accent/30 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-accent/80">
                        Sample
                      </span>
                    )}
                  </div>

                  <blockquote className="mt-5 flex-1 text-[15px] leading-7 text-ink/85">
                    “{testimonial.quote}”
                  </blockquote>

                  <figcaption className="mt-6 border-t border-line pt-5">
                    <p className="text-sm font-semibold text-ink">
                      {testimonial.name}
                    </p>
                    {testimonial.detail && (
                      <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted">
                        {testimonial.detail}
                      </p>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
