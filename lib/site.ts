export const SITE_NAME = "Japan Luggage Check";

export const SITE_TAGLINE =
  "Will your suitcase fit on the Shinkansen, and what does it cost to forward it? Bags over 160 cm need an oversized-baggage seat on the Tokaido, Sanyo and Kyushu Shinkansen (¥1,000 fee if you skip it). Yamato TA-Q-BIN from Tokyo to Kyoto for a Size 160 suitcase is ¥3,160 cash / ¥2,870 cashless at current rates.";

export const DISCLAIMER_SHORT = "Educational estimate, not official. Yamato's quote, your receipt and JR station staff are final; rates and rules can change.";

export const HONESTY =
  "Rates from Yamato Transport's Japanese cash and cashless tables (revised 2025-10-01, checked 2026-10-12); JR rules from JR Central, JR West, JR Kyushu and JR East. Not affiliated with Yamato, JR, or any airport.";

/** Live on GitHub Pages under the repo name. Not linked while the Vercel account returns 402. */
function pagesTool(name: string, label: string): { href: string; label: string } {
  return { href: `https://akiba-labs.github.io/${name}/`, label };
}

export const SIBLING_TOOLS = [
  pagesTool("japan-trip-brain", "Japan Trip Brain"),
  pagesTool("japan-tax-free-refund", "Japan Tax-Free Refund"),
  pagesTool("japan-visa-fee", "Japan Visa Fee"),
  pagesTool("kyushu-travel-discount", "Kyushu Travel Discount"),
  pagesTool("japan-customs-allowance", "Japan Customs Allowance"),
  pagesTool("japan-tb-screening", "Japan TB Screening (JPETS)"),
  pagesTool("japan-dual-pricing", "Japan Dual Pricing"),
  pagesTool("japan-alert-decoder", "Japan Alert Decoder"),
  pagesTool("japan-pr-check", "Japan PR Guideline Check"),
  pagesTool("japan-intl-postage", "Japan International Postage 2027"),
  pagesTool("japan-reentry-check", "Japan Re-entry Deadline Check"),
  pagesTool("japan-overseas-dependents", "Japan Overseas Dependents Check"),
  pagesTool("japan-parttime-check", "Japan Part-time Work Check"),
  pagesTool("japan-driving-check", "Japan Driving Check"),
  pagesTool("hotel-ota-calculator", "Hotel OTA Calculator"),
  pagesTool("house-rules-check", "House Rules Check"),
  pagesTool("japan-mynumber-card-check", "Japan My Number Card Check"),
  pagesTool("japan-hsp-points", "Japan HSP Points Calculator"),
  pagesTool("japan-pet-quarantine", "Japan Pet Quarantine Check"),
  pagesTool("japan-leaving-tax", "Japan Leaving Tax Check"),
  pagesTool("japan-disaster-prep", "Japan Disaster Prep Check"),
  pagesTool("japan-lost-item", "Japan Lost Item Check"),
  pagesTool("japan-medical-cost-cap", "Japan High-Cost Medical Expense Check"),
  pagesTool("japan-job-loss", "Japan Job Loss Check"),
  pagesTool("japan-visa-renewal", "Japan Visa Renewal Window Check"),
  pagesTool("japan-jlpt-check", "Japan JLPT Level Check"),
  pagesTool("japan-graduate-visa", "Japan Graduate Visa Check"),
  pagesTool("pitch-roast", "Pitch Roast"),
  pagesTool("saas-bill-cutter", "SaaS Bill Cutter"),
] as const;

/** free-agent-tools has no GitHub Pages site. Render as text, never as a link. */
export const AGENT_API_NOTE = "Agent API: coming back soon";

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (production) return `https://${production.replace(/^https?:\/\//, "")}`;
  return "https://japan-luggage.vercel.app";
}
