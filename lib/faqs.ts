export interface Faq {
  q: string;
  a: string;
}

export const homeFaqs: Faq[] = [
  {
    q: "How do I submit a project?",
    a: "Click “Submit Project Requirement”, select your service, answer a few smart questions about your project, upload any files (logo, images, documents) and submit. You get a confirmation immediately and we review every request carefully.",
  },
  {
    q: "Do I need to pay advance?",
    a: "Yes — after we finalize scope, price and timeline, projects start with a 40–50% advance. This is standard professional practice and protects both sides. The full payment terms are always shared in writing before you pay anything.",
  },
  {
    q: "How many revisions are included?",
    a: "Basic packages include 1 revision, standard 2 and premium 3. Revision means improvement within the agreed scope — new features or a complete redesign are quoted separately, and we always tell you before any extra cost.",
  },
  {
    q: "Can I upload files with my requirement?",
    a: "Yes. The project form supports logos, images, videos, PDFs and documents. Files are stored securely, linked only to your request and never shared publicly.",
  },
  {
    q: "Do you provide maintenance?",
    a: "Yes — monthly maintenance plans start at ₹1,999/month. Domain, hosting, paid APIs and ad spend are separate third-party costs unless they are written into the final quote.",
  },
];

export const allFaqs: Faq[] = [
  ...homeFaqs,
  {
    q: "What happens after I submit my requirement?",
    a: "We review your details and files, then get in touch on WhatsApp or email (your choice) within 24 hours with questions or a clear proposal — scope, price and timeline. No obligation until you approve the quotation.",
  },
  {
    q: "How is the price decided?",
    a: "Pricing is transparent and based on your scope: pages/screens, features, integrations, deadline, domain/hosting setup and maintenance needs. You see a clear guide price while filling the form, then the final written quote confirms the exact amount — before any commitment. Third-party costs (domain, hosting, paid APIs) are always listed separately.",
  },
  {
    q: "Will I see the work before final payment?",
    a: "Always. You get a preview/review version first, revisions happen, and only after your approval and final payment is the project delivered with all files and access.",
  },
  {
    q: "Who owns the website/app after delivery?",
    a: "You do. Domain, hosting and accounts are set up in your name. Source code handover is defined clearly in the agreement — included in most custom projects.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. The process is fully online — requirement form, WhatsApp/email communication, and international payment options are available.",
  },
  {
    q: "What if I'm not sure which service I need?",
    a: "Just use the contact form or WhatsApp and describe your problem in plain words. We'll suggest the right solution and honest options — including cheaper ones if they fit better.",
  },
  {
    q: "Is my data and files safe?",
    a: "Uploaded files are stored securely, accessible only from the admin panel, and used only to understand your project. See the privacy policy for full details.",
  },
  {
    q: "Do you sign an NDA?",
    a: "Yes. If your project involves sensitive ideas or data, we're happy to sign a simple NDA before you share the details — just ask before we start.",
  },
  {
    q: "Do you provide a GST invoice?",
    a: "Yes — every payment comes with a proper invoice, and a GST invoice is provided where applicable. Share your GST number and it's added to the invoice.",
  },
  {
    q: "What if I need urgent delivery?",
    a: "Faster timelines are possible for many projects with a small rush charge, depending on the scope and current workload. Mention your deadline in the form and we'll confirm what's realistic — before you commit.",
  },
  {
    q: "What if I don't have content or images?",
    a: "No problem. We'll guide you on what's needed, use clean placeholders to start, and suggest stock or AI options. Professional copywriting or photography can be arranged as an add-on.",
  },
  {
    q: "Can you buy the domain and hosting for me?",
    a: "Yes. We can set up domain and hosting on your behalf and register them in your name — you always own them. These are third-party costs, billed separately or reimbursed, and listed clearly in the quote.",
  },
  {
    q: "Do I own the source code?",
    a: "Yes — for custom projects the source code is handed over as part of delivery when it's included in your package. Whether it's included is always stated clearly in the written scope, so there are no surprises.",
  },
  {
    q: "What happens if I delay feedback?",
    a: "The timeline simply pauses until your feedback arrives, then continues from where we left off. Nothing is lost — long delays may shift the final delivery date, that's all.",
  },
  {
    q: "Can I pay milestone-wise?",
    a: "Yes. Larger projects can be split into milestones — a payment at each stage instead of one big amount. We agree the milestones in writing before any work starts.",
  },
  {
    q: "Can I cancel after receiving the quotation?",
    a: "Yes. A quotation is free and no-obligation — you can cancel before paying the advance at no cost. Once work has started, cancellation follows the written refund policy.",
  },
  {
    q: "Do you provide support after delivery?",
    a: "Yes. Every project includes a short post-delivery support window for fixes, plus optional monthly care plans (from ₹1,999/month) for ongoing updates, backups and monitoring.",
  },
  {
    q: "Do you provide a training video?",
    a: "Yes. For websites, apps and tools you get a short walkthrough video and documentation, so you or your team can handle everyday updates confidently.",
  },
  {
    q: "Can I request changes after delivery?",
    a: "Yes. Changes within your included revisions are completed before final delivery. After delivery, new changes are quoted as a small task or covered under a maintenance plan.",
  },
  // Last deliberately: it is the only entry here that answers a question about
  // the company rather than about buying from it, and it exists for a reader
  // who searched the name and landed on a page full of other companies.
  //
  // It also reaches Google as data. allFaqs feeds faqSchema() on /faq, so this
  // question and answer ship inside FAQPage structured data — a second,
  // machine-readable place where the two spellings are stated to be different
  // businesses. See the matching paragraph in app/about/page.tsx for why.
  {
    q: "Is Skilloura the same as Skillora?",
    a: "No — they are different. Skilloura is spelled with a U, from “Skill + Aura”. Skillora, without the U, is an unrelated name used by several other companies. If you searched for Skilloura and were shown results for Skillora, the search engine corrected your spelling. Skilloura is a digital services company founded by Sonam Das, based in Bhubaneswar, Odisha, building websites, apps and AI automation. The official website is www.skilloura.com.",
  },
];
