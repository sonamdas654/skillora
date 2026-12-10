import type { Metadata } from "next";

// /login is the only auth page the crawler can reach. It is not in
// robots.txt's Disallow list the way /admin, /client and /unauthorized are,
// it is a Client Component so it could not export metadata of its own, and
// with no metadata it inherited the root title — "Skilloura — Smart Digital
// Services, Delivered with Skill." — and emitted no canonical at all.
//
// Search Console on 2026-12-11 showed the cost under "Duplicate without
// user-selected canonical": https://www.skilloura.com/login?next=/get-started
// had been crawled as a page in its own right. Every ?next= target the site
// ever sends someone to is another such URL, each a near-copy of the last,
// each wearing the homepage's title.
//
// A sign-in form has nothing to offer a searcher, so the fix is to say so
// rather than to canonicalise the variants onto /login: noindex keeps them
// all out, including ?next= values nobody has thought of yet. follow stays
// true because the page does link back into the site.
//
// A layout is used because metadata cannot be exported from a "use client"
// module. It renders children unchanged and adds no markup.
export const metadata: Metadata = {
  // The root layout applies a `%s | Skilloura` template, so the name is
  // added for us; spelling it out here gave "Sign in — Skilloura | Skilloura".
  title: "Sign in",
  description: "Sign in to your Skilloura client account.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
