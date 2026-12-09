import Link from "next/link";
import Image from "next/image";

// The mark + "Skilloura" wordmark come straight from the original artwork
// (public/logo-core.png). The "SMART DIGITAL SERVICES" tagline and gradient
// underline are re-rendered as real text/CSS below it — inside the bitmap
// they become unreadably small at header sizes; here they stay crisp at
// any size.
//
// The underline reproduces the ORIGINAL artwork's ramp, sampled straight out
// of public/logo-full.webp at its most saturated row: blue #476ed2, through
// violet #7442ff, into coral and amber #f0af69.
//
// It had been changed to run petrol -> aura, on the reasoning that the blue
// fought the site palette. The owner's instruction is to leave the logo
// alone, so it is back to the artwork's own colours. This is the right call
// regardless: the lockup is one thing, and having the CSS underline disagree
// with the printed logo would mean two different versions of the same mark.
// `xs` exists for the footer's identity line, where the lockup was setting the
// height of the whole band. It is the same three parts at a smaller scale
// rather than a stripped-down mark — splitting the lockup would mean two
// different versions of the logo on one page.
export default function Logo({ size = "sm" }: { size?: "xs" | "sm" | "lg" }) {
  const img =
    size === "lg" ? "h-16 sm:h-20" : size === "xs" ? "h-9 sm:h-10" : "h-12 sm:h-14";
  const tagline =
    size === "lg"
      ? "text-[11px] sm:text-[12px]"
      : size === "xs"
        ? "text-[8px] sm:text-[9px]"
        : "text-[9px] sm:text-[10px]";
  const line = size === "lg" ? "h-[4px]" : size === "xs" ? "h-[2px]" : "h-[3px]";

  return (
    <Link
      href="/"
      className="inline-flex flex-col items-center group"
      aria-label="Skilloura — Smart Digital Services"
    >
      <span className="sr-only">Skilloura</span>
      <Image
        src="/logo-core.png"
        alt="Skilloura logo"
        width={903}
        height={560}
        // Eager for the header lockup, lazy for the footer's.
        //
        // priority was removed earlier because it emitted a <link rel=preload>
        // for a srcset up to 3840w. What was missed is that in Next 16
        // loading="eager" emits that preload too, so the built homepage still
        // carried TWO of them with no priority anywhere in this file: one at
        // imageSizes 120px for the header, and one at 90px for the FOOTER
        // lockup at the very bottom of the page.
        //
        // Dropping it from both was tried and is wrong. imageSizes caps what
        // the browser actually fetches, so the header's preload pulls a ~256w
        // candidate, not 3840w — it was never the expensive one. Removing it
        // measured the header logo painting 8,674ms after DOMContentLoaded on
        // a 1.6 Mbps / 4x CPU profile: the brand mark missing for over eight
        // seconds, to save a few kB.
        //
        // So only the footer's copy loses it. That one is below the fold on
        // every page, where lazy is simply correct, and it has no business on
        // the critical path.
        loading={size === "xs" ? undefined : "eager"}
        sizes={size === "lg" ? "160px" : size === "xs" ? "90px" : "120px"}
        className={`${img} w-auto transition-transform duration-300 group-hover:scale-[1.03]`}
      />
      <span
        className={`${tagline} ${size === "xs" ? "mt-0.5" : "mt-1"} font-bold uppercase tracking-[0.18em] text-ink-soft leading-none whitespace-nowrap`}
      >
        Smart Digital Services
      </span>
      <span
        className={`${line} ${size === "xs" ? "mt-1" : "mt-1.5"} w-3/5 rounded-full`}
        style={{
          background:
            "linear-gradient(90deg, #476ed2 0%, #515aff 20%, #7442ff 40%, #9042e9 55%, #d78b81 85%, #f0af69 100%)",
        }}
        aria-hidden
      />
    </Link>
  );
}
