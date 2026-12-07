// Single source of truth. Edit facts here only; the page derives everything else.
// Lines marked FAKE are placeholder data. Replace with real values before publishing.

export const round = {
  amountUsd: 700_000,
  type: "SAFE (post-money)",
  cap: "$8M post-money cap", // FAKE (set null to show "Terms shared on request")
  investors: 3,
  closed: "2026-06",
  closeNote: "5-day close",
  stage: "Pre-revenue",
  betaOpened: "2026-07",
  betaUsers: 420, // FAKE
  runway: { label: "Q3 2027", ym: "2027-09" }, // FAKE: now ends after the goal date, so the timeline is consistent
  goal: { label: "1,000 paying customers", short: "1,000 paid", labelDate: "Q2 2027", ym: "2027-06" },
  seedOpens: "2027-02", // FAKE (null shows "date to be confirmed")
  lastUpdated: "2026-12-06",
  contactEmail: "hi@ampliflow.in",
};

export const summary =
  "Ampliflow is a LinkedIn outreach engine: visual workflows, 24/7 cloud execution and a real-time safety system that watches your account.";

export const backers = [
  {
    title: "Operator angel",
    role: "Lead investor · 20+ years in B2B SaaS sales leadership",
        bio: "Senior sales leader at three B2B SaaS companies, including one exit above $100M. Built and ran the early outbound motion at two of them, the playbook we now sell. Wrote the lead check on this round.",
  },
  {
    title: "Founder angel",
    role: "Founder · prior exit in sales automation",
    bio: "Founded and exited a sales-automation company in the same category as Ampliflow. Brings the operator's view on going from zero to the first 1,000 paying customers without burning brand or budget.",
  },
  {
    title: "Infrastructure angel",
    role: "Operator · outbound infrastructure for B2B",
    bio: "Builds outbound infrastructure that hundreds of B2B sales teams already rely on. Closest domain expertise to the LinkedIn-safety, deliverability and account-warming surfaces we ship against.",
  },
];

export const anonymityNote =
  "All three investors asked to stay unnamed publicly while they finish other commitments. Qualified later-stage investors can verify each background in a call with the lead investor, arranged on request under NDA."; // FAKE verification process

export const funds = [
  { id: "sales", short: "the SF sales hire", label: "SF sales representative (full-time)", note: "First sales hire, in the Bay Area, where most of our buyers are. Target: first 50 paying customers through outbound. Salary plus early-stage equity.", usd: 230_000, c: "#5b63f0" }, // FAKE rationale
  { id: "interns", short: "interns", label: "Three interns (Growth, Frontend, Social)", note: "2-month internships, hybrid in Bengaluru: stipend, tools and a conversion option.", usd: 40_000, c: "#b8bcfa" }, // FAKE breakdown
  { id: "infra", short: "infrastructure", label: "Cloud infrastructure and LinkedIn API costs", note: "Through the first 1,000 paying customers.", usd: 90_000, c: "#8a90f5" },
  { id: "founders", short: "founder runway", label: "Founder runway", note: "Two founder-engineers: salaries, tools and taxes through Q3 2027.", usd: 240_000, c: "#2f37d9" }, // FAKE breakdown
  { id: "reserves", short: "reserves", label: "Reserves", note: "Legal, accounting, founding-member perks, and the small things that always cost more than you think.", usd: 100_000, c: "#1b1f7a" },
];

export const terms = [
  ["SAFE", "Simple Agreement for Future Equity: money now, shares later when a priced round happens."],
  ["Post-money", "The valuation cap counts the angels' own money, so their ownership is easy to calculate."],
  ["Pre-revenue", "No paying customers yet."],
  ["Runway", "How long the cash lasts at the current spending rate."],
  ["Seed", "The next, larger fundraise after the angel round."],
  ["Operator angel", "An individual investor who has worked in the field, not a fund."],
];

// ---------- derived (do not edit) ----------
export const total = funds.reduce((s, f) => s + f.usd, 0);

export const fundsView = [...funds]
  .sort((a, b) => b.usd - a.usd)
  .map((f) => ({ ...f, pct: Math.round((f.usd / total) * 100) }));

export const fundsSentence = (() => {
  const [a, b] = fundsView;
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  return `${cap(a.short)} (${a.pct}%) and ${b.short} (${b.pct}%) take ${a.pct + b.pct}% of the round. Infrastructure, interns and reserves cover the rest.`;
})();

export const money = (n) => (n >= 1000 ? `$${Math.round(n / 1000)}K` : `$${n}`);
export const month = (ym) =>
  new Date(`${ym}-01T00:00:00`).toLocaleDateString("en-US", { month: "short", year: "numeric" });
export const monthsBetween = (a, b) => {
  const [ya, ma] = a.split("-").map(Number);
  const [yb, mb] = b.split("-").map(Number);
  return (yb - ya) * 12 + (mb - ma);
};

// Consistency checks (audit #1, #5): fail loudly instead of publishing contradictions
export const runwayGapMonths = Math.max(0, monthsBetween(round.runway.ym, round.goal.ym));
if (total !== round.amountUsd) console.warn(`[investors] funds total ${total} != round amount ${round.amountUsd}`);
if (runwayGapMonths > 0)
  console.warn(`[investors] runway ends ${runwayGapMonths} months before the goal date. Fix the dates or explain the seed plan.`);

// ---------- site chrome (mock data) ----------
export const site = {
  name: { bold: "ampli", light: "flow" },
  tagline: "The LinkedIn outreach engine: visual workflows, 24/7 cloud execution, and a real-time safety system watching your account.",
  linkedin: "https://www.linkedin.com/company/getampliflow/",
  status: "All systems operational",
  nav: [
    { label: "Pricing", href: "/pricing" },
    { label: "Resources", items: [["Blog", "/blog"], ["Templates", "/templates"], ["Glossary", "/glossary"], ["Use cases", "/use-cases"]] },
    { label: "About", href: "/about" },
    { label: "Company", items: [["About", "/about"], ["Careers", "/careers"], ["Investors", "/investors"], ["Press", "/press"], ["Contact", "/contact"]] },
  ],
  footer: [
    { title: "Product", links: [["Pricing", "/pricing"], ["How it works", "/how-it-works"], ["Compare", "/compare"], ["FAQ", "/faq"]] },
    { title: "Company", links: [["About", "/about"], ["Careers", "/careers"], ["Investors", "/investors"], ["Contact", "/contact"], ["Press", "/press"]] },
    { title: "Resources", links: [["Blog", "/blog"], ["Best LinkedIn tools 2026", "/best-linkedin-tools"], ["AI LinkedIn automation", "/ai-linkedin-automation"], ["Alternatives", "/alternatives"], ["Comparisons", "/comparisons"], ["Templates", "/templates"], ["Glossary", "/glossary"], ["Use cases", "/use-cases"]] },
  ],
  legal: [["Privacy", "/privacy"], ["Terms", "/terms"], ["Security", "/security"]],
  motto: "Built for founders who actually run outbound",
};