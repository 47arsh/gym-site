import { site } from "@/config/site";

/** Build a wa.me link with a prefilled, URL-encoded message. */
export function whatsappUrl(message: string): string {
  const number = site.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function telUrl(phone: string = site.phone): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(value);
}

export const freeTrialMessage = `Hi ${site.name}, I would like to book a free trial. Could you share the available times?`;

export const freeTrialUrl = whatsappUrl(freeTrialMessage);

export function planMessage(planName: string, price: number, duration: string) {
  return `Hi ${site.name}, I would like to join the ${planName} plan at ₹${formatINR(
    price,
  )} ${duration}. Could you help me get started?`;
}
