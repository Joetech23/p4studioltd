export const site = {
  name: "P4 Studio Limited",
  legalName: "P4 Studio Limited",
  shortName: "P4 Studio",
  tagline: "Where Rigour Meets Vision",
  description:
    "P4 Studio Limited is a design and project delivery practice in Abuja, Nigeria — providing practical, sustainable architecture, planning, project management and interior architecture, with direct senior-level involvement on every commission.",
  url: "https://p4studioltd.com",
  email: "info@p4studioltd.com",
  phone: "+2348038754320",
  phoneDisplay: "+234 803 875 4320",
  phoneAlt: "+2348088683101",
  phoneAltDisplay: "+234 808 868 3101",
  whatsapp: "2348038754320",
  emailAlt: "p4studioltd@gmail.com",
  address: {
    line1: "Dakwo, Kado, Kurudu",
    line2: "FCT Abuja",
    region: "FCT",
    country: "Nigeria",
  },
  serviceAreas: ["Abuja", "Lagos", "Port Harcourt", "Kaduna", "South Africa"],
  // CAC registration — a duly registered Nigerian limited company.
  cac: {
    registered: true,
    rcNumber: "RC: ••••••••",
  },
  socials: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    tiktok: "https://www.tiktok.com/",
    youtube: "https://www.youtube.com/@P4StudioLimited",
  },
  booking: "https://calendly.com/p4studioltd/30min",
  builtBy: {
    name: "Eaglescroft",
    url: "https://eaglescroft.com.ng",
  },
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
] as const;

export const stats = [
  { value: 4, suffix: "", label: "Core Disciplines" },
  { value: 7, suffix: "+", label: "Projects Delivered" },
  { value: 94, suffix: "%", label: "Principal-Led Oversight" },
  { value: 100, suffix: "%", label: "Commitment to Delivery" },
] as const;
