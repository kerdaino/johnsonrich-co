export const SITE_URL = "https://johnsonrich.com";

export const WHATSAPP_CHANNEL_URL =
  "https://whatsapp.com/channel/0029VbBi3D06xCSTv1aCb52i";

export const navigation = [
  { label: "Framework", href: "#framework" },
  { label: "Founder", href: "#founder" },
  { label: "Financial Intelligence", href: "#financial-intelligence" },
  { label: "Capital Markets", href: "#capital-markets" },
  { label: "AI & Capital", href: "#ai-future-of-capital" },
] as const;

export const domains = [
  {
    number: "01",
    title: "Financial Intelligence",
    href: "#financial-intelligence",
    summary:
      "Understand the beliefs and habits influencing your money decisions—and learn how to make those decisions with greater intention.",
  },
  {
    number: "02",
    title: "Capital Markets",
    href: "#capital-markets",
    summary:
      "Learn how to examine businesses, markets, and risk before putting your capital to work.",
  },
  {
    number: "03",
    title: "AI and the Future of Capital",
    href: "#ai-future-of-capital",
    summary:
      "Look beyond the AI hype and understand how technology is changing industries, competitive advantage, and value creation.",
  },
] as const;

export const capitalMarketAreas = [
  "Understand how the stock market works",
  "Learn how to examine companies and businesses",
  "Think clearly about risk and portfolio construction",
  "Develop a long-term decision-making framework",
] as const;

export const aiCapitalSubjects = [
  "Understand the structure of the AI industry",
  "Follow the value chains behind AI",
  "Examine competitive advantage and economic moats",
  "Recognise how AI is disrupting different sectors",
  "Think about company valuation in a changing economy",
  "Apply these insights to portfolio construction",
] as const;

export const socialLinks = [
  { label: "X", href: "https://x.com/_JohnsonRich" },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/14iNjhrMkb8/",
  },
  { label: "LinkedIn", href: null },
] as const satisfies ReadonlyArray<{
  label: string;
  href: string | null;
}>;

export const footerDomainLinks = domains.map(({ title, href }) => ({
  label: title === "AI and the Future of Capital" ? "AI and Future of Capital" : title,
  href,
}));
