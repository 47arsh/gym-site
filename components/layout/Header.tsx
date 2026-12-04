import { site } from "@/config/site";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";

const links = [
  site.programs.length > 0 && { label: "Programs", href: "#programs" },
  site.plans.length > 0 && { label: "Plans", href: "#plans" },
  site.trainers.length > 0 && { label: "Trainers", href: "#team" },
  { label: "Visit", href: "#visit" },
].filter((link): link is { label: string; href: string } => Boolean(link));

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-night/85 backdrop-blur-md">
      <div className="shell flex h-[72px] items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Logo />
          {site.demoMode && (
            <span className="hidden rounded-[4px] border border-accent/40 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-accent sm:inline-block">
              Demo
            </span>
          )}
        </div>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 lg:flex"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium uppercase tracking-[0.12em] text-ink/75 transition hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#free-trial"
            className="btn-primary px-3 py-2 text-[11px] sm:px-5 sm:py-3 sm:text-[13px]"
          >
            Free trial
          </a>
          <MobileNav links={links} />
        </div>
      </div>
    </header>
  );
}
