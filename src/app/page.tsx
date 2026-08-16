import Image from "next/image";
import { Header } from "@/components/Header";
import {
  aiCapitalSubjects,
  capitalMarketAreas,
  domains,
  footerDomainLinks,
  SITE_URL,
  socialLinks,
  WHATSAPP_CHANNEL_URL,
} from "@/data/site";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "JohnsonRich & Co. Ltd.",
  url: SITE_URL,
  logo: `${SITE_URL}/images/johnsonrich-logo.jpg`,
  description:
    "A capital intelligence company helping people think clearly about money, markets, and the forces shaping tomorrow’s economy.",
  email: "johnsonrichandco@gmail.com",
  sameAs: socialLinks.flatMap((link) => (link.href ? [link.href] : [])),
};

type SectionIntroProps = {
  label: string;
  title: string;
  description?: string | readonly string[];
  light?: boolean;
};

function SectionIntro({ label, title, description, light }: SectionIntroProps) {
  const paragraphs =
    typeof description === "string" ? [description] : description;

  return (
    <div className={`section-intro ${light ? "section-intro-light" : ""}`}>
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {paragraphs ? (
        <div className="section-description">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ) : null}
    </div>
  );
}

type ProgrammeFeatureProps = {
  label: string;
  name: string;
  title: string;
  description: readonly string[];
  cta: string;
  href: string;
  inverted?: boolean;
};

function ProgrammeFeature({
  label,
  name,
  title,
  description,
  cta,
  href,
  inverted,
}: ProgrammeFeatureProps) {
  return (
    <article className={`programme ${inverted ? "programme-inverted" : ""}`}>
      <div>
        <p className="programme-label">{label}</p>
        <p className="programme-name">{name}</p>
        <h3>{title}</h3>
      </div>
      <div className="programme-copy">
        <div className="programme-description">
          {description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <a
          className={`button ${inverted ? "button-light" : "button-dark"}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {cta} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-heading">
          <div className="page-shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Money. Markets. The Future of Capital.</p>
              <h1 id="hero-heading">
                Your financial future should not be left to guesswork.
              </h1>
              <div className="hero-supporting-copy">
                <p>
                  Every day, you make decisions about earning, spending,
                  investing, and preparing for what is ahead. But most people
                  were never taught how money really works, how markets create
                  wealth, or how technology is changing where opportunity lives.
                </p>
                <p>
                  JohnsonRich & Co. helps you replace confusion with clarity—and
                  turn that clarity into wiser financial decisions.
                </p>
              </div>
              <div className="hero-actions">
                <a className="button button-dark" href="#domains">
                  Explore Your Next Step <span aria-hidden="true">↓</span>
                </a>
                <a
                  className="text-link"
                  href={WHATSAPP_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join the Free Channel <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <figure className="hero-portrait">
              <div className="portrait-frame">
                <Image
                  src="/images/founder-johnson-rich.webp"
                  alt="Johnson Rich, founder of JohnsonRich & Co. Ltd."
                  fill
                  priority
                  sizes="(max-width: 767px) 92vw, (max-width: 1100px) 43vw, 500px"
                />
              </div>
              <figcaption>
                <p>Johnson Rich</p>
                <p>Founder</p>
              </figcaption>
            </figure>
          </div>
          <ul className="page-shell hero-index" aria-label="Areas of focus">
            <li>Money</li>
            <li>Markets</li>
            <li>Future of capital</li>
          </ul>
        </section>

        <section className="framework section-dark" id="framework">
          <div className="page-shell framework-grid">
            <SectionIntro
              light
              label="The Capital Operating System"
              title="You don’t need more financial noise. You need a better way to think."
              description={[
                "Before the stock tip, the investment app, or the next big opportunity comes something deeper: the way you understand money.",
                "The Capital Operating System connects the three questions behind every meaningful financial decision.",
              ]}
            />
            <ol className="framework-steps">
              <li>
                <span>01</span>
                <div>
                  <h3>Understand your money</h3>
                  <p>
                    Recognise the beliefs, habits, and decisions shaping what you
                    earn, keep, and build.
                  </p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>Understand the market</h3>
                  <p>
                    Learn how businesses, markets, risk, and capital work before
                    putting your money to work.
                  </p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>Understand what is changing</h3>
                  <p>
                    See how technology, AI, and economic change are reshaping
                    industries and creating new forms of value.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className="founder section-pad" id="founder">
          <div className="page-shell founder-grid">
            <div className="founder-heading">
              <p className="eyebrow">The Founder</p>
              <h2>Helping people think clearly before they act financially.</h2>
            </div>
            <div className="founder-copy">
              <p className="founder-lead">
                Johnson Rich believes that lasting wealth is built through
                ownership, control, and scalability—but it begins with the
                ability to see clearly.
              </p>
              <p>
                Many financial outcomes are shaped long before an investment is
                made. They begin with the beliefs people hold about money, the
                habits they repeat, and the opportunities they have learned to
                recognise or overlook.
              </p>
              <p>
                This is the thinking behind the Capital Operating System: a
                framework created to help people examine those patterns,
                understand how capital works, and make decisions for themselves.
              </p>
              <p>
                Through JohnsonRich & Co., Johnson is helping people move beyond
                financial noise and approach money, markets, and the future with
                greater clarity.
              </p>
              <p className="founder-signoff">Johnson Rich — Founder</p>
            </div>
          </div>
        </section>

        <section className="domains-overview" id="domains">
          <div className="page-shell">
            <SectionIntro
              label="Where Do You Need Clarity?"
              title="Start with the question in front of you."
              description={[
                "You may be trying to change the way you handle money. You may want to understand the stock market without blindly following tips. Or you may be wondering how AI will change your industry and where tomorrow’s value will be created.",
                "Whatever your starting point, you need more than information. You need a framework you can use.",
              ]}
            />
            <div className="domain-grid">
              {domains.map((domain) => (
                <a className="domain-card" href={domain.href} key={domain.href}>
                  <span className="domain-number">{domain.number}</span>
                  <div>
                    <h3>{domain.title}</h3>
                    <p>{domain.summary}</p>
                  </div>
                  <span className="domain-arrow" aria-hidden="true">
                    ↘
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="domain-detail financial-detail" id="financial-intelligence">
          <div className="page-shell">
            <div className="domain-heading-row">
              <SectionIntro
                label="Domain 01"
                title="Make better money decisions from the inside out."
                description={[
                  "Your financial choices are not shaped by numbers alone. Your habits, beliefs, experiences, and expectations also influence what you earn, keep, spend, and build.",
                  "Financial Intelligence helps you recognise those patterns so you can approach money with greater clarity, discipline, and intention.",
                ]}
              />
            </div>
            <div className="offering-grid">
              <ProgrammeFeature
                label="Start Free"
                name="Free WhatsApp Channel"
                title="Begin with practical financial insight."
                description={[
                  "Join the free JohnsonRich & Co. WhatsApp Channel for clear lessons and ongoing insights about money, financial behaviour, and better decision-making.",
                  "There is no fee and no commitment. Just a practical place to begin thinking differently about money.",
                ]}
                cta="Join the Free Channel"
                href={WHATSAPP_CHANNEL_URL}
              />
              <ProgrammeFeature
                inverted
                label="Go Deeper"
                name="Financial Rewiring Mentorship"
                title="Work through the patterns behind your decisions."
                description={[
                  "If you need more direct guidance, Financial Rewiring Mentorship gives you a structured environment to examine your financial behaviour and apply the frameworks taught across JohnsonRich & Co.",
                  "This is financial education and decision support, not personalised investment advice.",
                ]}
                cta="Explore the Mentorship"
                href="https://wa.link/nz5g8j"
              />
            </div>
          </div>
        </section>

        <section className="domain-detail markets-detail" id="capital-markets">
          <div className="page-shell">
            <div className="split-heading">
              <SectionIntro
                label="Domain 02"
                title="Participate with understanding—not guesswork."
              />
              <div className="split-description">
                <p>
                  The stock market should not feel like a place where you simply
                  follow tips and hope for the best.
                </p>
                <p>
                  We teach you how to look beneath price movements, examine the
                  businesses behind the numbers, think clearly about risk, and
                  make more informed long-term decisions.
                </p>
              </div>
            </div>

            <div className="subject-layout">
              <p className="subject-label">Areas of focus</p>
              <ol className="subject-list">
                {capitalMarketAreas.map((area, index) => (
                  <li key={area}>
                    <span>0{index + 1}</span>
                    <p>{area}</p>
                  </li>
                ))}
              </ol>
            </div>

            <ProgrammeFeature
              label="Featured Programme"
              name="Stock Market Mastery"
              title="Build the knowledge behind better market decisions."
              description={[
                "Stock Market Mastery is a structured programme for people who want to understand the market for themselves.",
                "You will develop practical foundations in stock-market participation, company analysis, risk, and portfolio thinking—so your decisions are guided by knowledge rather than noise.",
              ]}
              cta="Explore Stock Market Mastery"
              href="https://kerdaino.github.io/stock-market-simplified/"
            />
          </div>
        </section>

        <section className="domain-detail ai-detail section-dark" id="ai-future-of-capital">
          <div className="page-shell">
            <div className="split-heading split-heading-light">
              <SectionIntro
                light
                label="Domain 03"
                title="See beyond the AI hype to where value is really moving."
              />
              <div className="split-description">
                <p>
                  AI is not only changing how people work. It is reshaping
                  industries, business models, competitive advantage, and the
                  movement of capital.
                </p>
                <p>
                  JohnsonRich & Co. helps you study AI as an economic force—so
                  you can understand where value is being created, what may be
                  disrupted, and how the changing economy should influence the
                  way you think.
                </p>
              </div>
            </div>

            <div className="subject-layout subject-layout-dark">
              <p className="subject-label">Subjects</p>
              <ul className="ai-subjects">
                {aiCapitalSubjects.map((subject, index) => (
                  <li key={subject}>
                    <span>0{index + 1}</span>
                    <p>{subject}</p>
                  </li>
                ))}
              </ul>
            </div>

            <ProgrammeFeature
              inverted
              label="Featured Programme"
              name="AI Capital Strategy"
              title="Learn how to think about AI through the lens of capital."
              description={[
                "AI Capital Strategy is for people who want to move beyond using AI tools and understand the businesses, industries, and economic forces behind them.",
                "The programme applies capital thinking to sector analysis, competitive advantage, valuation, and portfolio construction.",
              ]}
              cta="Explore AI Capital Strategy"
              href="https://wa.link/8lcrc6"
            />
          </div>
        </section>

        <section className="community" id="community">
          <div className="page-shell community-grid">
            <p className="eyebrow">Join the Community</p>
            <div>
              <h2>You don’t have to navigate the changing economy alone.</h2>
              <p>
                Join the free JohnsonRich & Co. WhatsApp Channel for ongoing
                lessons on money, capital markets, and the forces shaping
                tomorrow’s economy.
              </p>
              <p>
                Come to learn, think more clearly, and make your next decision
                from a place of understanding.
              </p>
            </div>
            <a
              className="button button-dark"
              href={WHATSAPP_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Join the Free WhatsApp Channel <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="page-shell">
          <div className="footer-top">
            <a className="footer-brand" href="#top">
              <span>JohnsonRich</span>
              <span>& Co. Ltd.</span>
            </a>
            <nav className="footer-columns" aria-label="Footer navigation">
              <section aria-labelledby="footer-domains-heading">
                <h2 id="footer-domains-heading">Domains</h2>
                <ul aria-labelledby="footer-domains-heading">
                  {footerDomainLinks.map((link) => (
                    <li key={link.href}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="footer-connect-heading">
                <h2 id="footer-connect-heading">Connect</h2>
                <ul aria-labelledby="footer-connect-heading">
                  <li>
                    <a
                      href={WHATSAPP_CHANNEL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp Channel <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                  <li>
                    <a href="mailto:johnsonrichandco@gmail.com">Email</a>
                  </li>
                </ul>
              </section>
              <section aria-labelledby="footer-follow-heading">
                <h2 id="footer-follow-heading">Follow</h2>
                <ul aria-labelledby="footer-follow-heading">
                  {socialLinks.map((link) => (
                    <li key={link.label}>
                      {link.href ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label} <span aria-hidden="true">↗</span>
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

          <p className="footer-disclaimer">
            JohnsonRich & Co. teaches decision frameworks and financial education,
            not personalized investment advice.
          </p>

          <div className="footer-bottom">
            <p>© 2026 JohnsonRich & Co. Ltd.</p>
            <div className="footer-notes">
              <p>Built on the Capital Operating System™.</p>
              <a
                href="https://www.kdevglobal.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit the KD Global website"
              >
                Website powered by KD Global <span aria-hidden="true">↗</span>
              </a>
            </div>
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
