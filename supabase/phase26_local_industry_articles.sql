-- =====================================================================
-- Skilloura — three more industry cost guides.
--
-- WHY THESE THREE
--
-- Search Console, 90 days: the industry cost guides are the only pages on
-- this site that rank for what a customer actually types. Measured average
-- positions — restaurant 4.9, gym 6.0, salon 7.1, portfolio 10.0, clinic
-- 15.4 — all of them page one or close to it, against a homepage that ranks
-- only for the brand name. The format works. Seven business types are
-- covered; the obvious gaps with real demand in India are not.
--
-- Each one is anchored to a reference layout that already exists and that a
-- reader can open, which is what the ranking articles do. The site's own
-- /references page calls these "reference layouts" and "starting points", not
-- demos: every build is customised to the client's content, brand and
-- workflow, so wording that implies a throwaway dummy site misrepresents the
-- work and undersells it.
--
--   real-estate-website-cost-india  -> /demo/web-realestate
--   hotel-resort-website-india      -> /demo/web-local
--   school-website-india            -> /demo/web-education
--
-- School is kept distinct from the existing coaching-institute article:
-- admissions, fee payment, transfer certificates and parent communication,
-- not batches and course catalogues.
--
-- Every price is read from lib/services.ts, not invented:
--   website-development  starting ₹20,000, 3-20 days
--   Basic ₹20,000+ · Business ₹35,000+ · Premium ₹60,000+
--
-- Idempotent: the leading delete makes re-running safe.
-- =====================================================================

delete from public.blog_posts where slug in (
  'real-estate-website-cost-india',
  'hotel-resort-website-india',
  'school-website-india'
);

-- ── 1. Real estate ───────────────────────────────────────────────────
insert into public.blog_posts
  (slug, title, meta_description, date, read_minutes, category, content,
   key_takeaways, cost_table, faqs, service_cta_slug, service_cta_label,
   demo_slug, demo_label, related_slugs, sources, status)
values (
  'real-estate-website-cost-india',
  'Real Estate Website Cost in India: Listings, Site Visits & Leads',
  'What a property website costs in India in 2026 — listings, photo galleries, site-visit booking and lead capture. Real guide prices, and a reference layout you can open.',
  '2026-12-09',
  8,
  'Website Development',
  $body$**A real estate website in India starts around ₹20,000** for a clean listings site with enquiry forms, and lands near ₹60,000 once site-visit booking, saved searches and a proper admin panel are in it.

The difference is not design. It is how much of the work the site does for you after a buyer lands on it.

## What a property buyer actually does

They do not read your About page. They filter.

Budget, locality, BHK, ready-to-move or under construction. If your site cannot answer those four questions in one screen, the buyer goes back to the portal they came from — and on that portal you are one of forty builders paying for the same lead.

That is the whole argument for having your own site: on a portal you rent attention, and the lead is sold to your competitors too.

## The five things that decide the price

### 1. How listings are managed

A site where a developer edits HTML every time a flat sells is not a product, it is a liability. You need an admin panel where your own team adds a property, uploads photos, sets the price and marks it sold.

This is the single largest piece of the build, and the thing most cheap quotes leave out.

### 2. Photos and floor plans

Property sells on photographs. That means galleries that load fast on a phone, floor-plan images that can be zoomed, and ideally a walkthrough video embed.

Large unoptimised images are the most common reason a property site feels slow, and slow is the same as closed.

### 3. Site-visit booking

A form that says "we will call you" converts far worse than a calendar that says "Saturday 11 AM or Sunday 4 PM".

Booking also changes what happens internally: the visit lands in a list your sales team works from, instead of a WhatsApp message someone forgets.

### 4. Where the lead goes

Every enquiry should reach you three ways — on WhatsApp, by email, and stored on the site so nothing is lost when a phone dies. If the quote does not say where leads are stored, ask.

### 5. RERA and legal pages

Projects covered by RERA need the registration number displayed. Price disclaimers, carpet-area definitions and a privacy policy are not optional either. These are cheap to build and expensive to omit.

## What the ranges look like

- **Around ₹20,000** — listings with photos, filters and an enquiry form. Admin panel to add and edit properties. Right for an agency with a steady handful of listings.
- **Around ₹35,000** — adds site-visit booking, saved searches, agent profiles and a WhatsApp handoff. This is where most property businesses should be.
- **₹60,000 and up** — multiple projects, EMI calculators, document downloads, CRM integration, multiple languages.

Three to twenty days, depending on which of those it is.

## The costs that come after

- **Hosting**, monthly, because the site stores data.
- **Photography.** Budget for it separately. It is the highest-return money you will spend on this site.
- **Keeping listings current.** A site showing flats that sold six months ago costs you trust you cannot buy back.

## Do you need an app as well?

Almost certainly not. Buyers do not install an app to look at four projects. A fast mobile website is found in search, shared on WhatsApp and needs nothing installed — and Google will never show an app to someone searching "3 bhk flat in bhubaneswar".$body$,
  '["A real estate site starts near ₹20,000; site-visit booking and saved searches push it toward ₹60,000.","The admin panel your own team uses to add and sell listings is the biggest piece of the build, and the part cheap quotes omit.","Buyers filter by budget, locality, BHK and possession — a site that cannot answer those four loses to the portal.","A booking calendar converts far better than a \"we will call you\" form.","On a property portal the lead you pay for is sold to your competitors too; on your own site it is not."]'::jsonb,
  '[{"item":"Listings site with filters and enquiry form","price":"₹20,000+"},{"item":"Adds site-visit booking and agent profiles","price":"₹35,000+"},{"item":"Multi-project, calculators, CRM integration","price":"₹60,000+"},{"item":"Typical timeline","price":"3–20 days"}]'::jsonb,
  '[{"q":"Why not just use a property portal?","a":"Use both. The portal brings volume, but the lead is sold to several builders at once and you pay per lead forever. Your own site turns the enquiry into yours alone, and costs nothing per lead after it is built."},{"q":"Can my team add properties without a developer?","a":"Yes, and insist on it. The site should come with an admin panel where your staff add a property, upload photos, set the price and mark it sold. A site that needs a developer for every change stops being updated within months."},{"q":"Do I need to show the RERA number?","a":"For projects registered under RERA, yes — the registration number must be displayed. Carpet-area definitions and price disclaimers belong on the site too. These are inexpensive to build and expensive to leave out."},{"q":"Will it work properly on a phone?","a":"It has to. Most property searches in India happen on a phone, usually on mobile data. That means compressed images, filters that work with a thumb, and a call button that is always reachable."},{"q":"How long does it take?","a":"Three to twenty days depending on scope. The listings and admin panel are quick; booking, calculators and integrations are what extend it."}]'::jsonb,
  'website-development',
  'Get a property website quote',
  '/demo/web-realestate',
  'See the real estate reference layout',
  '["website-development-cost-india","how-small-businesses-get-more-leads-online","what-to-prepare-before-building-a-website"]'::jsonb,
  '[]'::jsonb,
  'published'
);

-- ── 2. Hotel and resort ──────────────────────────────────────────────
insert into public.blog_posts
  (slug, title, meta_description, date, read_minutes, category, content,
   key_takeaways, cost_table, faqs, service_cta_slug, service_cta_label,
   demo_slug, demo_label, related_slugs, sources, status)
values (
  'hotel-resort-website-india',
  'Hotel & Resort Website in India: Direct Bookings, Not Commission',
  'What a hotel or resort website costs in India, and how direct booking saves the 15-25% commission an OTA takes. Rooms, galleries, enquiry and payment — with a reference layout you can open.',
  '2026-12-09',
  8,
  'Website Development',
  $body$**A hotel or resort website starts around ₹20,000** and reaches ₹60,000 with live availability and online payment. The reason to build one is arithmetic, not vanity.

## The commission problem

Booking portals take roughly **15% to 25%** of every reservation. On a ₹4,000 room night that is ₹600 to ₹1,000 gone, every night, forever.

A website that costs ₹35,000 once pays for itself somewhere around the fortieth direct booking. After that the saving is permanent.

This is not an argument for leaving the portals. They are how new guests find you. It is an argument for owning the guest who already knows your name — because a large share of people who see you on a portal then search for your hotel directly before booking. If nothing of yours comes up, they book on the portal and you pay the commission on a guest you had already won.

## What the site has to do

### Show the rooms properly

Each room type needs its own set of photographs, the occupancy, the amenities and the rate. A single gallery of twelve nice pictures does not help somebody choosing between a deluxe and a suite.

### Answer the questions that stop a booking

Check-in and check-out times. Whether breakfast is included. Parking. Whether pets are allowed. Cancellation terms. Distance from the station or the beach.

Every one of these, unanswered, is a reason to close the tab.

### Take the booking

There are three levels, and they cost very differently:

- **Enquiry form or WhatsApp.** Cheapest. The guest asks, you confirm by hand. Fine for a small property.
- **Request-to-book.** The guest picks dates and submits; you confirm availability. Most small hotels land here.
- **Live availability with payment.** A real booking engine with a calendar, inventory and online payment. This is the expensive one, and it is right once you are turning away enquiries because nobody answered at 11 PM.

### Be findable locally

The hotel's Google Business Profile does more for discovery than the website does. The website's job is to be the place that profile points at, and to carry the same name, address and phone — because Google checks that they agree.

## What the ranges look like

- **Around ₹20,000** — rooms, galleries, amenities, location, enquiry form and WhatsApp. Honest and effective for a guest house or homestay.
- **Around ₹35,000** — adds request-to-book with dates, offers and packages, reviews, and a gallery built for a phone.
- **₹60,000 and up** — live availability, online payment, multiple room inventory, seasonal rates.

Three to twenty days.

## What comes after

- **Hosting**, monthly.
- **Photography**, and this is the one to spend on. Guests book pictures.
- **Keeping rates current.** A site showing last season's tariff costs you the booking and the trust.
- **Payment gateway fees** if you take money online, typically around 2% per transaction — which is still far below an OTA commission.$body$,
  '["Booking portals take roughly 15-25% per reservation; a ₹35,000 site pays for itself around the fortieth direct booking.","Keep the portals for discovery, but own the guest who already knows your name and searches for you directly.","Each room type needs its own photographs, occupancy and rate — one shared gallery does not help someone choosing.","Check-in times, breakfast, parking, pets and cancellation terms: every unanswered question is a closed tab.","Live availability with payment is the expensive tier; request-to-book is where most small hotels should start."]'::jsonb,
  '[{"item":"Rooms, galleries, enquiry and WhatsApp","price":"₹20,000+"},{"item":"Adds request-to-book, offers, reviews","price":"₹35,000+"},{"item":"Live availability and online payment","price":"₹60,000+"},{"item":"Typical timeline","price":"3–20 days"}]'::jsonb,
  '[{"q":"Should I stop using booking portals?","a":"No. They are how guests who have never heard of you find you. The website is for the guest who already has your name — a large share of people who see you on a portal search for the hotel directly before booking, and if nothing of yours appears, you pay commission on a guest you had already won."},{"q":"Do I need live availability and online payment?","a":"Not at the start. Request-to-book — the guest picks dates, you confirm — covers most small hotels and costs far less. Move to live availability when you are losing bookings because nobody was awake to answer."},{"q":"How much do payment gateways charge?","a":"Around 2% per transaction in India, varying by provider and method. That is still well under the 15-25% a booking portal takes."},{"q":"What matters most for being found locally?","a":"The Google Business Profile, by a distance. The website supports it: same name, address and phone, because Google checks that the two agree before it trusts either."},{"q":"How long does it take?","a":"Three to twenty days. Rooms and galleries are quick; a booking engine with inventory and payment is what extends the timeline."}]'::jsonb,
  'website-development',
  'Get a hotel website quote',
  '/demo/web-local',
  'See the local business reference layout',
  '["restaurant-website-cost-india","google-business-profile-setup-guide","how-small-businesses-get-more-leads-online"]'::jsonb,
  '[]'::jsonb,
  'published'
);

-- ── 3. School ────────────────────────────────────────────────────────
insert into public.blog_posts
  (slug, title, meta_description, date, read_minutes, category, content,
   key_takeaways, cost_table, faqs, service_cta_slug, service_cta_label,
   demo_slug, demo_label, related_slugs, sources, status)
values (
  'school-website-india',
  'School Website in India: Admissions, Fees & Parent Communication',
  'What a school website costs in India — admission enquiries, online fee payment, notices and the mandatory disclosure page. Real guide prices and a reference layout you can open.',
  '2026-12-09',
  9,
  'Website Development',
  $body$**A school website starts around ₹20,000** and reaches ₹60,000 once online admission forms and fee payment are part of it.

A school site has two audiences that want opposite things, and most school websites serve neither well.

## Two audiences, one site

**Parents deciding where to admit their child** want fees, the admission process, the curriculum board, facilities, results, and the distance from home. They are comparing you against three other schools, on a phone, at night.

**Parents who already admitted** want the notice, the holiday list, the exam timetable and the fee receipt. They visit far more often and leave far faster.

Build the front page for the first group and a clearly-marked section for the second. The commonest mistake is a homepage full of last year's annual-day photographs, which helps neither.

## What the price is made of

### 1. The admission funnel

This is what the site is for. An enquiry form that captures the child's class, the parent's number and the preferred session, reaching the office immediately on WhatsApp and email.

Online application forms with document upload cost more and are worth it once enquiry volume is beyond what one person can call back.

### 2. Fee payment

Online fee payment removes the queue at the counter, and it is the single feature parents notice. It needs a payment gateway, a receipt the parent can download, and a record the office can reconcile.

Gateway charges in India run around 2% per transaction; some schools absorb this, some pass it on. Decide before you build.

### 3. Notices and circulars

The office must be able to post a notice without calling a developer. If they cannot, the website is stale within a term and parents go back to WhatsApp groups — which is where misinformation starts.

### 4. The mandatory disclosure page

CBSE-affiliated schools are required to publish a mandatory public disclosure — affiliation details, infrastructure, staff, fee structure and committee details — on the website. CISCE and state boards have their own requirements.

This is not optional and it is checked. Build it as a proper page with downloadable documents, not a scan dumped in a corner.

### 5. Photo galleries that do not break the site

Schools have thousands of photographs. Uploaded unoptimised, they make the site unusable on mobile data. Galleries need compression and lazy loading built in, or the office will unknowingly destroy the site's speed within a year.

## What the ranges look like

- **Around ₹20,000** — about, curriculum, facilities, faculty, gallery, contact, admission enquiry form and the disclosure page.
- **Around ₹35,000** — adds notices and circulars the office posts itself, downloadable documents, results, and a structured admission form.
- **₹60,000 and up** — online application with document upload, fee payment with receipts, parent login, transport and timetable sections.

Three to twenty days.

## What comes after

- **Hosting**, monthly, and more of it than a brochure site because of the photographs and documents.
- **Someone whose job it is to update it.** A school site without a named owner in the office is a dead site by the next admission season.
- **Gateway fees** if fees are collected online.
- **Yearly updates** — fee structure, staff list, disclosure documents, results. Budget time, not just money.

## One honest warning

A school website does not win admissions on its own. Parents decide on reputation, results, distance and fees. What the website does is make sure that a parent who has heard of you, and is checking at ten at night, finds the fees, the process and a way to enquire — instead of finding a page that last changed in 2021.$body$,
  '["A school site starts near ₹20,000; online admission forms and fee payment push it toward ₹60,000.","Two audiences want opposite things: parents choosing a school, and parents already enrolled. Serve both, in separate places.","CBSE-affiliated schools must publish a mandatory public disclosure on the website — build it as a real page with documents.","If the office cannot post a notice without a developer, the site is stale within one term.","Thousands of unoptimised photographs will quietly destroy the site''s speed; galleries need compression built in."]'::jsonb,
  '[{"item":"Information site with admission enquiry and disclosure","price":"₹20,000+"},{"item":"Adds notices, documents, results, structured forms","price":"₹35,000+"},{"item":"Online application, fee payment, parent login","price":"₹60,000+"},{"item":"Typical timeline","price":"3–20 days"}]'::jsonb,
  '[{"q":"Is the mandatory disclosure page compulsory?","a":"For CBSE-affiliated schools, yes — affiliation details, infrastructure, staff, fee structure and committee details must be published on the website. CISCE and state boards have their own requirements. Build it as a proper page with downloadable documents rather than a scanned image in a corner."},{"q":"Can the office post notices without a developer?","a":"They should be able to, and this is worth insisting on. A site where every circular needs a developer stops being updated within a term, and parents fall back to WhatsApp groups where misinformation spreads."},{"q":"How does online fee payment work?","a":"Through a payment gateway, with a downloadable receipt for the parent and a record the office can reconcile. Gateway charges in India are around 2% per transaction; decide before building whether the school absorbs that or passes it on."},{"q":"Will a website increase admissions?","a":"Not on its own. Parents decide on reputation, results, distance and fees. The website makes sure a parent who already has your name, checking at night on a phone, finds the fees, the process and a way to enquire — rather than a page that last changed years ago."},{"q":"How do we stop the gallery slowing the site down?","a":"Compression and lazy loading have to be built into the upload, not left to whoever is posting. Schools accumulate thousands of photographs, and unoptimised images are the commonest reason a school site becomes unusable on mobile data."}]'::jsonb,
  'website-development',
  'Get a school website quote',
  '/demo/web-education',
  'See the education reference layout',
  '["coaching-institute-website-india","website-development-cost-india","what-to-prepare-before-building-a-website"]'::jsonb,
  '[]'::jsonb,
  'published'
);

-- =====================================================================
-- To verify:
--   select slug, title, status, demo_slug from public.blog_posts
--   where slug in ('real-estate-website-cost-india',
--                  'hotel-resort-website-india',
--                  'school-website-india');
-- =====================================================================
