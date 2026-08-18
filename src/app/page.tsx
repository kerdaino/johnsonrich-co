import Image from "next/image";
import { Header } from "@/components/Header";
import {
  AI_CAPITAL_STRATEGY_URL,
  FINANCIAL_REWIRING_URL,
  footerDomainLinks,
  SITE_URL,
  socialLinks,
  STOCK_MARKET_MASTERY_URL,
  WHATSAPP_CHANNEL_URL,
} from "@/data/site";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "JohnsonRich & Co.",
  legalName: "JohnsonRich & Co. Ltd.",
  url: SITE_URL,
  logo: `${SITE_URL}/images/johnsonrich-logo-black.png`,
  description:
    "We help people understand money, markets, and the forces shaping capital so they can make smarter decisions about wealth creation.",
  email: "johnsonrichandco@gmail.com",
  sameAs: socialLinks.flatMap((link) => (link.href ? [link.href] : [])),
};

const capitalMarketAreas = [
  "— Stock market foundations",
  "— Investing vs. speculation",
  "— Company and sector analysis",
  "— Portfolio thinking and risk management",
] as const;

const aiCapitalSubjects = [
  "— The AI stack and where economic value is forming",
  "— How AI is reshaping industries and business models",
  "— Capital cycles applied to the AI economy",
  "— Sector and moat analysis for AI-driven businesses",
  "— Valuation and portfolio construction in an AI-shaped market",
  "— Institutional and business applications of AI capital thinking",
] as const;

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-heading">
          <div className="page-shell hero-layout">
            <div className="hero-rule" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="hero-copy" data-reveal>
              <p className="eyebrow">CAPITAL INTELLIGENCE COMPANY</p>
              <h1 id="hero-heading">Capital intelligence for a changing economy.</h1>
              <div className="hero-description">
                <p>
                  We help people understand money, markets, and the forces shaping
                  capital so they can make smarter decisions about wealth creation.
                </p>
                <p>
                  We do this through financial intelligence, capital markets, and
                  the economics of AI.
                </p>
              </div>
              <a className="hero-link" href="#domains">
                EXPLORE OUR DOMAINS
              </a>
            </div>
          </div>
        </section>

        <section className="framework section-dark" id="framework">
          <div className="page-shell framework-layout">
            <div className="framework-heading" data-reveal>
              <p className="eyebrow">CAPITAL OPERATING SYSTEM™</p>
              <h2>
                One framework connecting how we think about money, markets, and
                the future of capital.
              </h2>
            </div>
            <ol className="framework-steps">
              <li data-reveal>
                <span className="framework-number">01</span>
                <span>First, understand how money works.</span>
              </li>
              <li data-reveal>
                <span className="framework-number">02</span>
                <span>Then understand how markets work.</span>
              </li>
              <li data-reveal>
                <span className="framework-number">03</span>
                <span>Then understand where capital is going.</span>
              </li>
            </ol>
          </div>
        </section>

        <section className="founder" id="founder" aria-labelledby="founder-name">
          <div className="page-shell founder-layout">
            <figure className="founder-portrait" data-reveal>
              <Image
                src="/images/founder-johnson-rich.webp"
                alt="Johnson Rich"
                fill
                sizes="(max-width: 820px) calc(100vw - 2.5rem), (max-width: 1200px) 42vw, 500px"
              />
            </figure>
            <div className="founder-note" data-reveal>
              <h2 id="founder-name">Johnson Rich</h2>
              <p className="founder-role">FOUNDER</p>
              <div className="founder-biography">
                <p>
                  Johnson Rich is building the company around a simple belief:
                  ownership, control, and scalability are fundamental pathways to
                  wealth creation. This belief forms the kernel of the Capital
                  Operating System™, the framework connecting everything
                  JohnsonRich & Co. teaches.
                </p>
                <p>
                  He believes many financial outcomes are shaped by patterns people
                  develop long before they make investment decisions, and his work
                  focuses on making those patterns visible.
                </p>
                <p>
                  The company&apos;s mission is to build people who think independently
                  about money, capital, and the future.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="domains" id="domains" aria-labelledby="domains-heading">
          <div className="page-shell">
            <h2 className="domains-title" id="domains-heading" data-reveal>
              THREE DOMAINS. ONE FRAMEWORK.
            </h2>

            <article className="domain domain-financial" id="financial-intelligence">
              <div className="domain-intro" data-reveal>
                <h3>01 · Financial Intelligence</h3>
                <div className="domain-summary">
                  <p>
                    Understand money, financial behaviour, and the principles that
                    shape better financial decisions.
                  </p>
                  <p>Better financial decisions begin before the investment decision.</p>
                </div>
              </div>
              <div
                className="domain-offerings domain-offerings-two"
                data-reveal
              >
                <div className="offering">
                  <p className="offering-label">START FREE</p>
                  <a
                    className="offering-link programme-link"
                    href={WHATSAPP_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    JohnsonRich & Co. WhatsApp Channel
                  </a>
                  <p>
                    Join the JohnsonRich & Co. WhatsApp Channel for ongoing financial
                    intelligence, education, and insights. No cost, no commitment.
                  </p>
                </div>
                <div className="offering offering-dark">
                  <a
                    className="offering-link programme-link"
                    href={FINANCIAL_REWIRING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GO DEEPER — FINANCIAL REWIRING MENTORSHIP
                  </a>
                  <p>
                    For people who want more direct guidance working through their
                    financial decisions and behaviour, using the frameworks taught
                    across JohnsonRich & Co.
                  </p>
                </div>
              </div>
            </article>

            <article className="domain" id="capital-markets">
              <div className="domain-intro" data-reveal>
                <h3>02 · Capital Markets</h3>
                <div className="domain-summary">
                  <p>
                    We help you understand how capital markets work and develop the
                    knowledge and frameworks needed to participate intelligently.
                  </p>
                </div>
              </div>
              <div className="domain-body" data-reveal>
                <div className="coverage">
                  <p className="coverage-label">What we cover:</p>
                  <ul>
                    {capitalMarketAreas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                </div>
                <div className="offering programme-offering">
                  <a
                    className="offering-link programme-link"
                    href={STOCK_MARKET_MASTERY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    STOCK MARKET MASTERY
                  </a>
                  <p>
                    A structured program for building practical understanding of the
                    stock market, company analysis, risk, and portfolio thinking.
                  </p>
                </div>
              </div>
            </article>

            <article className="domain domain-ai section-dark" id="ai-future-of-capital">
              <div className="domain-intro" data-reveal>
                <h3>03 · AI & Future of Capital</h3>
                <div className="domain-summary">
                  <p>
                    We help you understand the economics of AI — not as a tool, but as
                    an economic force reshaping how capital moves, where value is
                    created, and how industries compete.
                  </p>
                </div>
              </div>
              <div className="domain-body" data-reveal>
                <div className="coverage">
                  <p className="coverage-label">What we cover:</p>
                  <ul>
                    {aiCapitalSubjects.map((subject) => (
                      <li key={subject}>{subject}</li>
                    ))}
                  </ul>
                </div>
                <div className="offering programme-offering offering-light">
                  <a
                    className="offering-link programme-link"
                    href={AI_CAPITAL_STRATEGY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI CAPITAL STRATEGY
                  </a>
                  <p>
                    An advanced program for people who want to understand where AI is
                    creating economic value and apply capital thinking to sector
                    analysis, moat analysis, valuation, and portfolio construction.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="community" id="community" aria-labelledby="community-heading">
          <div className="page-shell community-layout">
            <p className="eyebrow" data-reveal>
              COMMUNITY
            </p>
            <div data-reveal>
              <h2 id="community-heading">Learn. Think. Invest. Build.</h2>
              <p>
                Join the{" "}
                <a
                  href={WHATSAPP_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  JohnsonRich & Co. WhatsApp Channel
                </a>{" "}
                for ongoing financial intelligence, capital-market education, and
                insights on the changing economy. Free to join.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="page-shell">
          <div className="footer-top" data-reveal>
            <a className="footer-brand" href="#top">
              JohnsonRich & Co.
            </a>
            <nav className="footer-columns" aria-label="Footer navigation">
              <section aria-labelledby="footer-domains-heading">
                <h2 id="footer-domains-heading">Domains</h2>
                <ul>
                  {footerDomainLinks.map((link) => (
                    <li key={link.href}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="footer-connect-heading">
                <h2 id="footer-connect-heading">Connect</h2>
                <ul>
                  <li>
                    <a
                      href={WHATSAPP_CHANNEL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      JohnsonRich & Co. WhatsApp Channel
                    </a>
                  </li>
                  <li>
                    Email:{" "}
                    <a href="mailto:johnsonrichandco@gmail.com">
                      johnsonrichandco@gmail.com
                    </a>
                  </li>
                </ul>
              </section>
              <section aria-labelledby="footer-follow-heading">
                <h2 id="footer-follow-heading">Follow</h2>
                <ul>
                  {socialLinks.map((link) => (
                    <li key={link.label}>
                      {link.href ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <p className="coming-soon">
                          <span>{link.label}</span>
                          <span>Coming soon</span>
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            </nav>
          </div>

          <div className="footer-business-copy" data-reveal>
            <p className="footer-framework">Powered by the Capital Operating System™️.</p>
            <p>
              JohnsonRich & Co. teaches decision frameworks and financial education,
              not personalized investment advice. © 2026 JohnsonRich & Co. Ltd.
            </p>
          </div>

          <div className="footer-credit" data-reveal>
            <a
              href="https://www.kdevglobal.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Website powered by KD Global ↗
            </a>
          </div>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
