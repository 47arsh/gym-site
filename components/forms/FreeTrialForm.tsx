"use client";

import { useId, useRef, useState } from "react";
import { site } from "@/config/site";
import { whatsappUrl } from "@/lib/links";
import { WhatsApp } from "@/components/ui/Icons";

type FormErrors = {
  name?: string;
  phone?: string;
  goal?: string;
};

const goals = Array.from(
  new Set(["General fitness", ...site.programs.map((program) => program.title)]),
).concat("Not sure yet");

export function FreeTrialForm() {
  const id = useId();
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const goalRef = useRef<HTMLSelectElement>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [waUrl, setWaUrl] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const goal = String(data.get("goal") ?? "");
    const digits = phone.replace(/\D/g, "");

    const nextErrors: FormErrors = {};

    if (name.length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = "Enter a valid phone number.";
    }
    if (!goals.includes(goal)) {
      nextErrors.goal = "Please choose a goal.";
    }

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      return;
    }
    if (nextErrors.goal) {
      goalRef.current?.focus();
      return;
    }

    const message = `Hi ${site.name}, I would like to book a free trial.

Name: ${name}
Phone: ${phone}
Goal: ${goal}`;

    const url = whatsappUrl(message);
    setWaUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div
      id="free-trial"
      className="scroll-mt-24 rounded-card border border-accent/50 bg-surface p-6 sm:p-8"
    >
      <p className="eyebrow">Free trial</p>
      <h3 className="display mt-4 text-3xl text-ink">
        Your first session is on us.
      </h3>
      <p className="mt-3 text-sm leading-6 text-muted">
        Tell us a little about you. We will reply on WhatsApp with the next
        available time.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div>
          <label htmlFor={`${id}-name`} className="field-label">
            Name
          </label>
          <input
            ref={nameRef}
            id={`${id}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className="field"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
          />
          {errors.name && (
            <p
              id={`${id}-name-error`}
              role="alert"
              className="mt-2 text-xs text-red-400"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-phone`} className="field-label">
            Phone
          </label>
          <input
            ref={phoneRef}
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={site.phone}
            className="field"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
          />
          {errors.phone && (
            <p
              id={`${id}-phone-error`}
              role="alert"
              className="mt-2 text-xs text-red-400"
            >
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-goal`} className="field-label">
            Goal
          </label>
          <select
            ref={goalRef}
            id={`${id}-goal`}
            name="goal"
            defaultValue=""
            className="field appearance-none"
            aria-invalid={Boolean(errors.goal)}
            aria-describedby={errors.goal ? `${id}-goal-error` : undefined}
          >
            <option value="" disabled>
              Choose a goal
            </option>
            {goals.map((goal) => (
              <option key={goal} value={goal}>
                {goal}
              </option>
            ))}
          </select>
          {errors.goal && (
            <p
              id={`${id}-goal-error`}
              role="alert"
              className="mt-2 text-xs text-red-400"
            >
              {errors.goal}
            </p>
          )}
        </div>

        <button type="submit" className="btn-primary w-full">
          <WhatsApp className="h-4 w-4" />
          Send on WhatsApp
        </button>

        <p className="text-center text-[11px] leading-5 text-muted">
          No account, no spam. We do not store your details — your message opens
          directly in WhatsApp.
        </p>
      </form>

      <div aria-live="polite">
        {waUrl && (
          <p className="mt-4 border-t border-line pt-4 text-xs leading-5 text-muted">
            WhatsApp should have opened in a new tab.{" "}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent underline underline-offset-2"
            >
              Open the message
            </a>{" "}
            if it did not.
          </p>
        )}
      </div>
    </div>
  );
}
