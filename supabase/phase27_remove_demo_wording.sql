-- =====================================================================
-- Skilloura — stop calling the concept builds "demos".
--
-- WHY
--
-- The site's own /references page already has the right vocabulary: "real
-- reference layouts", "starting points", "every build is customised to your
-- actual content, brand and workflow". DemoChrome, which wraps every one of
-- these pages, says "Concept build" and "Yours would be designed around your
-- real content".
--
-- The blog and solutions copy disagreed with all of that. It called the same
-- pages "demos" — "Explore a live restaurant demo", "a live demo you can chat
-- with" — which reads as a throwaway dummy site rather than a working build
-- that a client's own version is made from. That undersells the work in the
-- exact place a buyer is deciding, including in the meta descriptions Google
-- shows in its results.
--
-- The matching change in the repo covers lib/, app/ and components/. This file
-- covers the part that is NOT in the repo: app/blog/[slug]/page.tsx imports
-- only the BlogPost *type* from lib/blog.ts and reads every field from
-- public.blog_posts, so editing lib/blog.ts changes nothing a visitor sees.
-- The live wording is in these rows.
--
-- WHAT IS DELIBERATELY NOT CHANGED
--
--   * The /demo/<id> routes. 63 URLs, the sitemap, /references and every
--     in-article link point at them. A rename is an SEO event, not a wording
--     fix, and is not worth it for a path segment buyers rarely read.
--   * The honest disclosures. Where a concept build has invented products,
--     invented stylists, or a keyword matcher instead of a real model, the
--     copy still says so. Only the noun changes. Dropping those would mean
--     presenting invented content as real client work, which is the opposite
--     of what was asked for.
--   * lib/focusServices.ts `evidence` (internal metadata, never rendered) and
--     the admin field labels, which intentionally match the demo_slug /
--     demo_label column names so whoever edits a row knows which field it is.
--
-- Written as replace() over the live values rather than fixed strings, because
-- what is actually in these rows cannot be read from here. That also makes it
-- idempotent: running it twice is a no-op, since the second pass finds nothing
-- left to replace.
-- =====================================================================

-- ── Link labels ──────────────────────────────────────────────────────
update public.blog_posts set demo_label =
  replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(
    demo_label,
    'Explore a live restaurant demo', 'Explore the live restaurant build'),
    'Explore a live gym demo',        'Explore the live gym build'),
    'Explore a live salon demo',      'Explore the live salon build'),
    'Explore a live clinic demo',     'Explore the live clinic build'),
    'Explore a live coaching demo',   'Explore the live coaching build'),
    'Explore a live dashboard demo',  'Explore the live dashboard build'),
    'Chat with a live AI demo',       'Chat with the live AI assistant'),
    'Chat with a live automation demo', 'Chat with the live automation build'),
    'Try a live store demo (with cart)', 'Try the live store build (with cart)'),
    'See a live portfolio/resume demo', 'See the live portfolio build')
where demo_label is not null and demo_label like '%demo%';

-- Safety net for any label the list above does not name: a trailing " demo"
-- becomes " build" rather than being left behind.
update public.blog_posts
   set demo_label = regexp_replace(demo_label, '\sdemos?$', ' build')
 where demo_label is not null and demo_label ~ '\sdemos?$';

-- ── Meta descriptions (these are what Google prints) ─────────────────
update public.blog_posts set meta_description =
  replace(replace(replace(replace(
    meta_description,
    'a live demo you can chat with.', 'a live chat you can try.'),
    'a live AI chat demo.',           'a live AI chat you can try.'),
    'a live demo.',                   'a live build you can open.'),
    'live demos.',                    'live concept builds.')
where meta_description is not null and meta_description like '%demo%';

-- ── Article bodies ───────────────────────────────────────────────────
update public.blog_posts set content =
  replace(replace(replace(replace(replace(
    content,
    'You can chat with a live AI support demo below.',
      'You can chat with the live AI support build below.'),
    'Chat with a live automation demo below.',
      'Chat with the live automation build below.'),
    'Try a live storefront demo with a working cart below.',
      'Try the live storefront build with a working cart below.'),
    'See the live demo above.', 'See the live build above.'),
    'not a template demo',     'not a template')
where content is not null and content like '%demo%';

-- =====================================================================
-- Verify — every one of these should come back empty:
--
--   select slug, demo_label from public.blog_posts
--    where demo_label ilike '%demo%';
--
--   select slug, meta_description from public.blog_posts
--    where meta_description ilike '%demo%';
--
--   select slug from public.blog_posts where content ilike '%demo%';
--
-- A row still listed by the third query is worth reading before touching: it
-- may be one of the honest disclosures, where the word belongs.
-- =====================================================================
