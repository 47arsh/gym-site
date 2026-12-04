/**
 * SINGLE SOURCE OF TRUTH
 * ----------------------
 * All gym-specific copy, numbers, contact details and image paths live here.
 * Rebrand the whole site (and the generated PDF) by editing this file and
 * swapping the files in /public/images.
 *
 * List limits from the brief:
 *   programs ≤ 4 · plans ≤ 3 · trainers ≤ 3 · gallery ≤ 6 · faqs ≤ 5
 * Empty arrays hide their section (and any nav link that points to them).
 */

export type Timing = {
  label: string;
  hours: string;
};

export type Hero = {
  headline: string;
  subline: string;
  /** Path under /public, e.g. "/images/hero.jpg" */
  image: string;
  /** Intrinsic image size, used for Open Graph tags. Defaults to 1800 × 1050. */
  imageWidth?: number;
  imageHeight?: number;
};

export type Program = {
  title: string;
  oneLine: string;
  /** Path under /public */
  image: string;
};

export type Plan = {
  name: string;
  /** Price in INR, no decimals */
  price: number;
  duration: string;
  /** Max 4 */
  features: string[];
  highlighted?: boolean;
};

export type Trainer = {
  name: string;
  role: string;
  /** Path under /public */
  image: string;
};

export type GalleryImage = {
  /** Path under /public */
  src: string;
  alt: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  detail?: string;
  /**
   * Demo testimonials are marked "Sample" in demoMode and are never rendered
   * once demoMode is false. Replace with real, permissioned quotes.
   */
  sample?: boolean;
};

export type Faq = {
  question: string;
  answer: string;
};

export type SiteConfig = {
  demoMode: boolean;
  /** Canonical origin, used for Open Graph and structured data */
  siteUrl: string;
  name: string;
  tagline: string;
  city: string;
  /** Optional path under /public. Falls back to styled text. */
  logo?: string;
  colors: {
    /** Bright accent; text on it is near-black */
    accent: string;
  };
  phone: string;
  /** Digits only, including country code (used for wa.me links) */
  whatsapp: string;
  email: string;
  address: string;
  mapsEmbedUrl: string;
  instagram: string;
  timings: Timing[];
  hero: Hero;
  programs: Program[];
  plans: Plan[];
  trainers: Trainer[];
  gallery: GalleryImage[];
  testimonials: Testimonial[];
  faqs: Faq[];
  guide: {
    title: string;
    /** Path under /public */
    filePath: string;
  };
};

export const site: SiteConfig = {
  demoMode: true,

  siteUrl: "https://forgefitness.example",
  name: "Forge Fitness",
  tagline: "Strength for real life.",
  city: "Bengaluru",
  colors: {
    accent: "#C8F54A",
  },

  phone: "+91 90000 00000",
  whatsapp: "919000000000",
  email: "hello@forgefitness.example",
  address: "14, 80 Feet Road, Indiranagar, Bengaluru 560038",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Indiranagar%2C+Bengaluru&output=embed",
  instagram: "https://www.instagram.com/forgefitness.sample",

  timings: [
    { label: "Monday – Friday", hours: "6:00 am – 10:00 pm" },
    { label: "Saturday", hours: "7:00 am – 8:00 pm" },
    { label: "Sunday", hours: "8:00 am – 2:00 pm" },
  ],

  hero: {
    headline: "Built, not born.",
    subline:
      "Coach-led strength, conditioning and boxing in the heart of Bengaluru. Your first week is on us.",
    image: "/images/hero.jpg",
    imageWidth: 1800,
    imageHeight: 1050,
  },

  programs: [
    {
      title: "Strength",
      oneLine:
        "Barbell fundamentals, progressive overload and small-group coaching.",
      image: "/images/program-strength.jpg",
    },
    {
      title: "Conditioning",
      oneLine:
        "Short, sharp engine sessions that build stamina without burning you out.",
      image: "/images/program-conditioning.jpg",
    },
    {
      title: "Boxing",
      oneLine: "Footwork, pad work and confidence. No sparring required.",
      image: "/images/program-boxing.jpg",
    },
    {
      title: "Mobility",
      oneLine:
        "Guided yoga and recovery work so you keep moving for the long run.",
      image: "/images/program-mobility.jpg",
    },
  ],

  plans: [
    {
      name: "Starter",
      price: 2499,
      duration: "per month",
      features: [
        "Full gym floor access",
        "Locker and shower",
        "One group class a week",
        "No joining fee",
      ],
    },
    {
      name: "Unlimited",
      price: 3999,
      duration: "per month",
      features: [
        "Everything in Starter",
        "Unlimited group classes",
        "Monthly progress check",
        "One guest pass a month",
      ],
      highlighted: true,
    },
    {
      name: "Coached",
      price: 7999,
      duration: "per month",
      features: [
        "Everything in Unlimited",
        "Two personal training sessions",
        "A plan built around you",
        "Priority class booking",
      ],
    },
  ],

  trainers: [
    {
      name: "Arjun Mehta",
      role: "Head coach — strength",
      image: "/images/trainer-arjun.jpg",
    },
    {
      name: "Rhea Kapoor",
      role: "Conditioning & boxing",
      image: "/images/trainer-rhea.jpg",
    },
    {
      name: "Nikhil Rao",
      role: "Mobility & recovery",
      image: "/images/trainer-nikhil.jpg",
    },
  ],

  gallery: [
    { src: "/images/gallery-1.jpg", alt: "The main training floor" },
    { src: "/images/gallery-2.jpg", alt: "Dumbbells and benches" },
    { src: "/images/gallery-3.jpg", alt: "Boxing gloves on the gym floor" },
    { src: "/images/gallery-4.jpg", alt: "Group class in the studio" },
    { src: "/images/gallery-5.jpg", alt: "The bench press station" },
    { src: "/images/gallery-6.jpg", alt: "A coach between rounds" },
  ],

  testimonials: [
    {
      quote:
        "Six months in and I am lifting numbers I never thought I would touch. The coaching is patient, precise and never showy.",
      name: "Ananya S.",
      detail: "Member since 2024",
      sample: true,
    },
    {
      quote:
        "I came for the boxing and stayed for everything else. Small classes, zero ego, and a plan that fits around work.",
      name: "Rohit M.",
      detail: "Member since 2023",
      sample: true,
    },
    {
      quote:
        "The mobility work fixed the back pain I had accepted as normal. I wish I had started sooner.",
      name: "Fatima K.",
      detail: "Member since 2024",
      sample: true,
    },
  ],

  faqs: [
    {
      question: "Do I need any experience to start?",
      answer:
        "No. Most people walk in as complete beginners. Every program has a scaled option, and a coach checks your form before you add load.",
    },
    {
      question: "What should I bring for my first session?",
      answer:
        "Comfortable training clothes, a water bottle and flat shoes. We provide towels, lockers and everything else you need.",
    },
    {
      question: "Can I freeze or cancel my membership?",
      answer:
        "Yes. Message us on WhatsApp and we will help you pause or cancel. No lock-in and no awkward phone calls.",
    },
    {
      question: "Do you offer day passes?",
      answer:
        "Yes, subject to capacity. Message us on WhatsApp and we will confirm availability for the day you want to visit.",
    },
    {
      question: "Is parking available?",
      answer:
        "There is paid street parking on 80 Feet Road and a public lot two minutes away. We are also a short walk from Indiranagar metro.",
    },
  ],

  guide: {
    title: "The First Four Weeks",
    filePath: "/workout-guide.pdf",
  },
};

/** Testimonials that are safe to render for the current mode. */
export const publishedTestimonials: Testimonial[] = site.demoMode
  ? site.testimonials
  : site.testimonials.filter((testimonial) => !testimonial.sample);
