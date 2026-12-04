import { site } from "@/config/site";
import { freeTrialUrl, telUrl } from "@/lib/links";
import { Logo } from "@/components/layout/Logo";
import { Clock, Instagram, Mail, MapPin, Phone, WhatsApp } from "@/components/ui/Icons";

const explore = [
  site.programs.length > 0 && { label: "Programs", href: "#programs" },
  site.plans.length > 0 && { label: "Plans", href: "#plans" },
  site.trainers.length > 0 && { label: "Trainers", href: "#team" },
  site.guide.filePath && { label: "Free guide", href: "#guide" },
  site.faqs.length > 0 && { label: "FAQ", href: "#faq" },
  { label: "Visit us", href: "#visit" },
].filter((link): link is { label: string; href: string } => Boolean(link));

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface/30 pb-28 pt-14 md:pb-10">
      <div className="shell">
        <div className="grid gap-10 border-b border-line pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              {site.tagline} A coach-led gym in {site.city}.
            </p>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink/70 transition hover:text-accent"
            >
              <Instagram className="h-4 w-4" />
              Instagram
            </a>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {explore.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink/80 transition hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              Contact
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-ink/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{site.address}</span>
              </li>
              <li>
                <a
                  href={telUrl()}
                  className="flex gap-3 transition hover:text-accent"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex gap-3 transition hover:text-accent"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              Opening hours
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {site.timings.map((timing) => (
                <li key={timing.label} className="flex gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>
                    <span className="block text-ink/85">{timing.label}</span>
                    <span className="text-muted">{timing.hours}</span>
                  </span>
                </li>
              ))}
            </ul>
            <a
              href={freeTrialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent transition hover:text-ink"
            >
              <WhatsApp className="h-4 w-4" />
              Book a free trial
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-[11px] uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          {site.demoMode ? (
            <p className="text-accent/80">
              Demo website — sample content for presentation only
            </p>
          ) : (
            <p>{site.city}</p>
          )}
        </div>
      </div>
    </footer>
  );
}
