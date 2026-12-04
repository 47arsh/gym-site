import { site } from "@/config/site";
import { formatINR, planMessage, whatsappUrl } from "@/lib/links";
import { Check, WhatsApp } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function Plans() {
  return (
    <section
      id="plans"
      className="section scroll-mt-20 border-b border-line bg-surface/25"
    >
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Membership</p>
          <h2 className="section-title mt-5">Simple plans. Serious training.</h2>
          <p className="body-copy mt-5">
            Three ways to train with us. Message on WhatsApp and we will help
            you pick the right fit — no pressure, no long sales call.
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-3">
          {site.plans.map((plan, index) => {
            const href = whatsappUrl(
              planMessage(plan.name, plan.price, plan.duration),
            );

            return (
              <li key={plan.name} className="h-full">
                <Reveal delay={index * 0.07} className="h-full">
                  <article
                    className={`relative flex h-full flex-col rounded-card border p-6 sm:p-7 ${
                      plan.highlighted
                        ? "border-accent/70 bg-surface"
                        : "border-line bg-night/40"
                    }`}
                  >
                    {plan.highlighted && (
                      <span className="absolute -top-3 left-6 rounded-[4px] bg-accent px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-night">
                        Most popular
                      </span>
                    )}

                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
                      {plan.name}
                    </h3>

                    <p className="mt-5 flex items-baseline gap-1.5">
                      <span className="font-display text-5xl leading-none text-ink">
                        ₹{formatINR(plan.price)}
                      </span>
                      <span className="text-xs uppercase tracking-[0.12em] text-muted">
                        {plan.duration}
                      </span>
                    </p>

                    <ul className="mt-7 flex-1 space-y-3.5 border-t border-line pt-6">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm leading-6 text-ink/80"
                        >
                          <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-8 w-full ${
                        plan.highlighted ? "btn-primary" : "btn-outline"
                      }`}
                    >
                      <WhatsApp className="h-4 w-4" />
                      Join {plan.name}
                    </a>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <p className="mt-7 text-xs uppercase tracking-[0.14em] text-muted">
          Prices in INR. Not sure which plan fits? Message us on WhatsApp.
        </p>
      </div>
    </section>
  );
}
