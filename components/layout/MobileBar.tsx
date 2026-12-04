import { site } from "@/config/site";
import { freeTrialUrl, telUrl } from "@/lib/links";
import { Phone, WhatsApp } from "@/components/ui/Icons";

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-night/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 gap-2.5 px-3 py-2.5">
        <a href={telUrl()} className="btn-outline px-4 py-3 text-xs">
          <Phone className="h-4 w-4" />
          Call
        </a>
        <a
          href={freeTrialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary px-4 py-3 text-xs"
          aria-label={`Message ${site.name} on WhatsApp`}
        >
          <WhatsApp className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
