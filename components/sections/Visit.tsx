import { site } from "@/config/site";
import { freeTrialUrl, telUrl } from "@/lib/links";
import { FreeTrialForm } from "@/components/forms/FreeTrialForm";
import {
  Clock,
  Instagram,
  Mail,
  MapPin,
  Phone,
  WhatsApp,
} from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function Visit() {
  return (
    <section id="visit" className="section scroll-mt-20">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Visit us</p>
          <h2 className="section-title mt-5">Come see the place.</h2>
          <p className="body-copy mt-5">
            Walk in, look around and meet a coach. No appointment needed during
            staffed hours.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <Reveal className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-card border border-line bg-surface/50 p-5">
                <MapPin className="h-5 w-5 text-accent" />
                <h3 className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Address
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink/85">
                  {site.address}
                </p>
              </div>

              <div className="rounded-card border border-line bg-surface/50 p-5">
                <Clock className="h-5 w-5 text-accent" />
                <h3 className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Hours
                </h3>
                <ul className="mt-2 space-y-2.5 text-sm text-ink/85">
                  {site.timings.map((timing) => (
                    <li key={timing.label} className="flex flex-col gap-0.5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                        {timing.label}
                      </span>
                      <span className="whitespace-nowrap">{timing.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-card border border-line bg-surface/50 p-5">
                <Phone className="h-5 w-5 text-accent" />
                <h3 className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Call or message
                </h3>
                <div className="mt-2 space-y-2 text-sm">
                  <a
                    href={telUrl()}
                    className="block text-ink/85 transition hover:text-accent"
                  >
                    {site.phone}
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-2 break-all text-ink/85 transition hover:text-accent"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    {site.email}
                  </a>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-ink/85 transition hover:text-accent"
                  >
                    <Instagram className="h-3.5 w-3.5 shrink-0" />
                    Instagram
                  </a>
                </div>
              </div>

              <div className="rounded-card border border-line bg-surface/50 p-5">
                <WhatsApp className="h-5 w-5 text-accent" />
                <h3 className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Quick actions
                </h3>
                <div className="mt-3 flex flex-col gap-2">
                  <a href={telUrl()} className="btn-outline px-4 py-3 text-xs">
                    <Phone className="h-4 w-4" />
                    Call the gym
                  </a>
                  <a
                    href={freeTrialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline px-4 py-3 text-xs"
                  >
                    <WhatsApp className="h-4 w-4" />
                    WhatsApp us
                  </a>
                </div>
              </div>
            </div>

            {site.mapsEmbedUrl ? (
              <div className="overflow-hidden rounded-card border border-line bg-surface">
                <iframe
                  src={site.mapsEmbedUrl}
                  title={`Map to ${site.name}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-[260px] w-full contrast-[0.92] [filter:invert(0.92)_hue-rotate(180deg)_grayscale(0.3)_brightness(0.95)] sm:h-[300px]"
                />
              </div>
            ) : (
              <div className="flex h-[260px] items-center justify-center rounded-card border border-line bg-surface px-6 text-center">
                <p className="max-w-xs text-sm leading-6 text-muted">
                  {site.address}
                </p>
              </div>
            )}
          </Reveal>

          <Reveal delay={0.08}>
            <FreeTrialForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
