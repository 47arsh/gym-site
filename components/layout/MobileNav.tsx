"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { freeTrialUrl, telUrl } from "@/lib/links";
import { Close, Menu, Phone, WhatsApp } from "@/components/ui/Icons";

type NavLink = {
  label: string;
  href: string;
};

export function MobileNav({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef(false);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const toggle = toggleRef.current;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        restoreFocusRef.current = true;
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (restoreFocusRef.current) {
        restoreFocusRef.current = false;
        toggle?.focus();
      }
    };
  }, [open]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="inline-flex h-11 w-11 items-center justify-center rounded-[7px] border border-line text-ink transition hover:border-accent hover:text-accent lg:hidden"
      >
        {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      {open && (
        <>
          <div
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 bg-night/75 backdrop-blur-sm lg:hidden"
            onClick={() => {
              restoreFocusRef.current = true;
              setOpen(false);
            }}
            aria-hidden="true"
          />
          <div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-x-0 top-[72px] z-50 max-h-[calc(100svh-72px)] overflow-y-auto border-b border-line bg-night px-5 pb-10 pt-5 shadow-2xl lg:hidden"
          >
            <div className="mb-5 flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">
                Menu
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={() => {
                  restoreFocusRef.current = true;
                  setOpen(false);
                }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[7px] border border-line text-ink hover:border-accent hover:text-accent"
              >
                <Close className="h-5 w-5" />
                <span className="sr-only">Close menu</span>
              </button>
            </div>

            <nav aria-label="Mobile primary">
              <ul className="divide-y divide-line border-y border-line">
                {links.map((link, index) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between py-4 text-lg font-medium text-ink transition hover:text-accent"
                    >
                      {link.label}
                      <span className="font-display text-sm text-muted">
                        0{index + 1}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <a
              href="#free-trial"
              onClick={() => setOpen(false)}
              className="btn-primary mt-6 w-full"
            >
              Free trial
            </a>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <a href={telUrl()} className="btn-outline">
                <Phone className="h-4 w-4" />
                Call
              </a>
              <a
                href={freeTrialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <WhatsApp className="h-4 w-4" />
                WhatsApp
              </a>
            </div>

            {site.demoMode && (
              <p className="mt-6 text-center text-[11px] uppercase tracking-[0.2em] text-muted">
                Demo website
              </p>
            )}
          </div>
        </>
      )}
    </>
  );
}
