export type Lang = "ar" | "en";

export interface Localized {
  ar: string;
  en: string;
}

export interface Condition {
  slug: string;
  title: Localized;
  /** Placeholder copy — clinician review required before launch. */
  blurb: Localized;
  /** Links to the booking form instead of a condition page. */
  bookingOnly?: boolean;
}

export const CONDITIONS: Condition[] = [
  {
    slug: "head-neck",
    title: { ar: "ألم الرأس والرقبة", en: "Head and neck pain" },
    blurb: {
      ar: "[نص قيد مراجعة الأخصائي: وصف قصير للحالة وكيف يقيّمها فريق العيادة.]",
      en: "[Clinician-review placeholder: short description of this condition and how the clinic assesses it.]",
    },
  },
  {
    slug: "spine",
    title: { ar: "العمود الفقري", en: "Spine" },
    blurb: {
      ar: "[نص قيد مراجعة الأخصائي: وصف قصير للحالة وكيف يقيّمها فريق العيادة.]",
      en: "[Clinician-review placeholder: short description of this condition and how the clinic assesses it.]",
    },
  },
  {
    slug: "joints",
    title: { ar: "المفاصل", en: "Joints" },
    blurb: {
      ar: "[نص قيد مراجعة الأخصائي: وصف قصير للحالة وكيف يقيّمها فريق العيادة.]",
      en: "[Clinician-review placeholder: short description of this condition and how the clinic assesses it.]",
    },
  },
  {
    slug: "tmj-jaw",
    title: { ar: "الفك (TMJ)", en: "Jaw (TMJ)" },
    blurb: {
      ar: "[نص قيد مراجعة الأخصائي: وصف قصير لاضطراب المفصل الفكي الصدغي وكيف يُقيّم.]",
      en: "[Clinician-review placeholder: short description of temporomandibular disorder and how it is assessed.]",
    },
  },
  {
    slug: "dizziness-balance",
    title: { ar: "الدوخة والتوازن", en: "Dizziness and balance" },
    blurb: {
      ar: "[نص قيد مراجعة الأخصائي: وصف قصير لحالات الدوخة وعدم الثبات وكيف تُقيّم.]",
      en: "[Clinician-review placeholder: short description of dizziness and unsteadiness and how they are assessed.]",
    },
  },
  {
    slug: "pelvic-health",
    title: { ar: "صحة حوض المرأة", en: "Women's pelvic health" },
    blurb: {
      ar: "[نص قيد مراجعة الأخصائي: وصف قصير وكيف يُقيّم في العيادة.]",
      en: "[Clinician-review placeholder: short description and how it is assessed at the clinic.]",
    },
  },
  {
    slug: "psychological-support",
    title: { ar: "دعم نفسي", en: "Psychological support" },
    blurb: {
      ar: "[نص قيد مراجعة الأخصائي: وصف قصير لخدمات الدعم النفسي المتاحة.]",
      en: "[Clinician-review placeholder: short description of the psychological support services offered.]",
    },
  },
  {
    slug: "other",
    title: { ar: "أخرى", en: "Other" },
    blurb: {
      ar: "لست متأكداً من المشكلة؟ احجز تقييماً أولياً ودع الفريق يرشدك.",
      en: "Not sure where your problem fits? Book an initial assessment and let the team guide you.",
    },
    bookingOnly: true,
  },
];

export const CONDITION_SLUGS = CONDITIONS.map((c) => c.slug);

export interface Branch {
  key: "clinic" | "academy" | "community";
  name: Localized;
  tagline: Localized;
  href: string;
  live: boolean;
}

export const BRANCHES: Branch[] = [
  {
    key: "clinic",
    name: { ar: "العيادة", en: "Clinic" },
    tagline: {
      ar: "Because You Are Body Mind & Soul - Inseparable",
      en: "Because You Are Body Mind & Soul - Inseparable",
    },
    href: "/clinic",
    live: true,
  },
  {
    key: "academy",
    name: { ar: "الأكاديمية", en: "Academy" },
    tagline: { ar: "First to Learn… First to Lead", en: "First to Learn… First to Lead" },
    href: "/academy",
    live: false,
  },
  {
    key: "community",
    name: { ar: "المجتمع", en: "Community" },
    tagline: { ar: "One Community, One Health", en: "One Community, One Health" },
    href: "/community",
    live: false,
  },
];

/** Contact details supplied by the clinic — confirm before launch. */
export const CONTACT = {
  phoneDisplay: "0512568866",
  phoneHref: "tel:0512568866",
  // Palestinian mobile numbers use country code 970 on WhatsApp.
  whatsappHref: "https://wa.me/970512568866",
  email: "Fizikclinic@gmail.com",
  instagramHandle: "fizik.clinic",
  instagramHref: "https://instagram.com/fizik.clinic",
  address: {
    ar: "بيت حنينا، طلعة حزمة، زقاق 4",
    en: "Beit Hanina, Hizma ascent, Alley 4",
  } as Localized,
};
