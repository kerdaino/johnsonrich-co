export const SITE_URL = "https://johnsonrich.com";

export const WHATSAPP_CHANNEL_URL =
  "https://whatsapp.com/channel/0029VbBi3D06xCSTv1aCb52i";

export const FINANCIAL_REWIRING_URL = "https://wa.link/nz5g8j";

export const STOCK_MARKET_MASTERY_URL =
  "https://kerdaino.github.io/stock-market-simplified/";

export const AI_CAPITAL_STRATEGY_URL = "https://wa.link/8lcrc6";

export const navigation = [
  { label: "Framework", href: "#framework" },
  { label: "Founder", href: "#founder" },
  { label: "Financial Intelligence", href: "#financial-intelligence" },
  { label: "Capital Markets", href: "#capital-markets" },
  { label: "AI & Future of Capital", href: "#ai-future-of-capital" },
] as const;

export const footerDomainLinks = navigation.slice(2);

export const socialLinks = [
  { label: "X", href: "https://x.com/_JohnsonRich" },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/14iNjhrMkb8/",
  },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/johnson-rich-455143250" },
  { label: "Instagram", href: "https://www.instagram.com/_johnsonrich" },
  { label: "Discord", href: "https://discord.gg/KWevKyRXWd" },
] as const satisfies ReadonlyArray<{
  label: string;
  href: string;
}>;
