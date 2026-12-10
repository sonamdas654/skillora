export const site = {
  name: "Skilloura",
  domain: "skilloura.com",
  tagline: "Smart Digital Services, Delivered with Skill.",
  positioning:
    "Skilloura helps businesses, creators and professionals build websites, apps, AI automation, designs, dashboards and digital systems with a clear requirement-based process.",
  email: "contact@skilloura.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "916370133101",
  // Canonical origin. Verified against production: skilloura.com 308-redirects
  // to www.skilloura.com, so www is the canonical host and the fallback must
  // agree with it. A fallback that disagreed would silently flip every
  // canonical tag to a URL that redirects, the moment the env var went missing.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.skilloura.com",
  businessHours: "Mon–Sat, 10 AM – 7 PM IST",
  // Locality and postal code as the Google Business Profile publishes them.
  // No street line: the profile itself carries only a Plus Code, so inventing
  // one would put a claim on the site that Google cannot corroborate — and
  // corroboration is the entire point of repeating this here.
  //
  // The postcode was 751031 and did not match. Read off the profile itself in
  // Business Profile Manager on 2026-12-11, the address is "bhubaneswar,
  // patia, Odisha 751024" — 751024 is Patia's PIN. Google reconciles a site's
  // structured data against the profile, so a postcode that disagrees weakens
  // the very match the comment above claims to be making. Corrected to the
  // profile's own value.
  locality: "Bhubaneswar",
  postalCode: "751024",
  // Names the home region as well as the reach. Google reads local intent
  // from visible copy, not just schema, and "India + global" alone gave it
  // nothing to place the business against. Renders in two spots: the footer
  // ("Serving …") and the contact page's Service area card.
  serviceArea: "Odisha, India · remote across India and worldwide",
  googleReviewUrl: "https://g.page/r/CVYteEbTuWymEAI/review",
  // The same profile without /review: the business entity rather than the
  // form for leaving a star rating. Used in the Organization schema's sameAs,
  // where what is wanted is the record Google already holds for this company.
  googleBusinessUrl: "https://g.page/r/CVYteEbTuWymEAI",
};

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const budgetRanges = [
  "Below ₹5,000",
  "₹5,000–₹10,000",
  "₹10,000–₹25,000",
  "₹25,000–₹50,000",
  "₹50,000+",
  "Custom budget",
];

export const projectStatusOptions = [
  "Just exploring",
  "Need quotation",
  "Ready to start",
  "Urgent project",
  "Need consultation first",
];

export const contactTimes = [
  "Morning (9 AM – 12 PM)",
  "Afternoon (12 PM – 4 PM)",
  "Evening (4 PM – 8 PM)",
  "Night (8 PM – 11 PM)",
  "Anytime",
];
