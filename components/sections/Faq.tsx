import { site } from "@/config/site";
import { whatsappUrl } from "@/lib/links";
import { Plus, WhatsApp } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function Faq() {
  const questionUrl = whatsappUrl(
    `Hi ${site.name}, I have a question about training at the gym.`,
  );

  return (
    <section
      id="faq"
      className="section scroll-mt-20 border-b border-line bg-surface/25"
    >
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">FAQ</p>
          <h2 className="section-title mt-5">Questions, answered.</h2>
          <p className="body-copy mt-5 max-w-sm">
            Still unsure about something? Send a message and a real person will
            reply.
          </p>
          <a
            href={questionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline mt-7"
          >
            <WhatsApp className="h-4 w-4" />
            Ask on WhatsApp
          </a>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="border-t border-line">
            {site.faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="faq-item group border-b border-line"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
                  <span className="flex gap-4">
                    <span className="mt-1 font-display text-xs text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[15px] font-medium leading-6 text-ink transition group-hover:text-accent sm:text-base">
                      {faq.question}
                    </span>
                  </span>
                  <Plus className="faq-icon mt-1 h-4 w-4 shrink-0 text-accent transition duration-300" />
                </summary>
                <p className="pb-6 pl-8 text-sm leading-6 text-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
