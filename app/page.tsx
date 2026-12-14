import { Interactions } from "./interactions";
import { GlassPointer } from "./glass-pointer";
import { BrandWordmark } from "./brand-wordmark";
import { SiteFooter } from "./site-footer";
import { ProtocolFigures } from "./protocol-figures";
import { FitToScreen } from "./fit-to-screen";
import { BoundaryDiagram } from "./boundary-diagram";
import { PartnersSection } from "./partners-section";
import { BlogSection } from "./blog-section";
import { WaitlistSection } from "./waitlist-section";
import { VELA_DOCS } from "./site";

const NAV_LINKS = [
  { href: "#privacy", label: "Privacy" },
  { href: "#spec", label: "Protocol" },
  { href: "#how", label: "How it works" },
  { href: "#faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
  { href: VELA_DOCS, label: "Vela docs", external: true },
];

// Compliance leads: it is half of what the product is for, and the first thing
// an institutional reader looks for.
const FAQ_ITEMS = [
  {
    q: "What about compliance?",
    a: "A bounded reveal exists for authorized review. It covers one named account, is read-only and size-capped, and is available only to an allowlisted authority whose access expires. It is not a bulk export, and it discloses nothing about any other user.",
  },
  {
    q: "If positions are private, how do you stop bad debt?",
    a: "Every operation is health-checked inside the enclave before it is approved. Borrows must be overcollateralized, stale prices are rejected, and liquidations run in two steps with pre-funded liquidators, so there are no flash loans.",
  },
  {
    q: "What is visible on-chain?",
    a: "There is no public link between your wallet and Noct activity; amounts are visible where funds cross into Vela. Positions, balances, debt and collateral are not published.",
  },
  {
    q: "What do I have to trust?",
    a: "AWS, whose Nitro hardware isolates the enclave. Horizen Labs, which operates the Vela platform. DIA, the price source. Attestation proves which code ran on genuine hardware. It does not prove the code is free of bugs, and no independent audit has been completed yet.",
  },
  {
    q: "Is this live?",
    a: "The contracts are deployed on Base Sepolia. The app joins Vela's testnet once the Vela team deploys it. There is no date yet, and no independent audit has been completed.",
  },
];

// One question = one frosted card.
function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="glass glass-react">
      <summary>
        {q}
        <span className="faq-x">+</span>
      </summary>
      <p>{a}</p>
    </details>
  );
}

export default function Home() {
  return (
    <>
      {/* night sky — stars, moon glow and horizon aurora, fixed behind everything */}
      <div className="ambient" aria-hidden="true">
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
      </div>

      {/* cursor spotlight — fixed, follows the pointer across the whole page */}
      <div className="page-spot" id="spot" aria-hidden="true" />

      {/* nav — floating glass pill */}
      <div className="nav-wrap">
        <header className="nav glass" id="nav">
          <a className="wordmark" href="#top" aria-label="NoctFinance — home">
            <BrandWordmark />
          </a>
          <nav className="nav-links">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={l.external ? "nav-gh" : undefined}
                {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {l.label}
              </a>
            ))}
          </nav>
          {/* Kept in the header on desktop and tablet; mobile uses the menu CTA. */}
          <a className="btn btn-gradient btn-sm" href="#waitlist">
            Join<span className="cta-the">{" the"}</span> waitlist
          </a>
          {/* Phone-width menu. A <details> so the links are reachable with no JS
              at all; interactions.tsx only adds close-on-select and Escape. */}
          <details className="nav-menu" id="navMenu">
            <summary aria-label="Open menu">
              <span className="burger" aria-hidden="true" />
            </summary>
            <nav className="nav-menu-panel glass">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {l.label}
                </a>
              ))}
              <a className="btn btn-gradient nav-menu-cta" href="#waitlist">
                Join the waitlist
              </a>
            </nav>
          </details>
        </header>
      </div>

      <main id="top">
        {/* hero */}
        <section className="hero" id="hero">
          <h1 className="reveal">
            <span className="hero-line">Lend and borrow</span>
            <span className="hero-line">
              on-chain{" "}
              <span className="decrypt" id="decrypt" data-text="without broadcasting">
                without broadcasting
              </span>
            </span>
            <span className="hero-line">your balance sheet.</span>
          </h1>
          <p className="sub reveal">
            Positions are processed inside a hardware enclave on Vela, not published
            on-chain. A bounded reveal exists for authorized review.
          </p>
          <div className="cta-row reveal">
            <a className="btn btn-gradient" href="#waitlist">
              Join the waitlist
            </a>
            <a className="btn btn-outline" href={VELA_DOCS} target="_blank" rel="noopener noreferrer">
              How Vela works
            </a>
          </div>

          <dl className="stats reveal">
            <div className="stat">
              <dt className="stat-v">5</dt>
              <dd className="stat-l">contracts deployed on Base Sepolia</dd>
            </div>
            <div className="stat">
              <dt className="stat-v">3</dt>
              <dd className="stat-l">assets: USDC, ETH, ZEN</dd>
            </div>
            <div className="stat">
              <dt className="stat-v">AWS Nitro</dt>
              <dd className="stat-l">enclave execution</dd>
            </div>
            <div className="stat">
              <dt className="stat-v">1 account</dt>
              <dd className="stat-l">per compliance reveal, never bulk</dd>
            </div>
          </dl>
        </section>

        {/* how privacy works — one picture, one switch; fits a single screen */}
        <section className="section section-fit" id="privacy">
          <BoundaryDiagram title="Private inside. Settled in public." />
        </section>

        {/* spec sheet */}
        <section className="section" id="spec">
          <h2 className="reveal">
            Private by default.
            <br />
            Auditable by design.
          </h2>
          <div className="grid3 reveal">
            <article className="card glass glass-react">
              <h3>Confidential positions</h3>
              <p>
                Balances, debt and collateral stay encrypted inside Vela. Only a state
                root goes on-chain.
              </p>
              <dl className="kv">
                <div>
                  <dt>state</dt>
                  <dd>encrypted</dd>
                </div>
                <div>
                  <dt>runs in</dt>
                  <dd>AWS Nitro Enclave</dd>
                </div>
                <div>
                  <dt>on-chain</dt>
                  <dd>state root only</dd>
                </div>
              </dl>
            </article>
            <article className="card glass glass-react">
              <h3>Attested execution</h3>
              <p>
                Every borrow is health-checked inside the enclave. The enclave signs the
                result and contracts verify it before settling.
              </p>
              <dl className="kv">
                <div>
                  <dt>tee</dt>
                  <dd>AWS Nitro</dd>
                </div>
                <div>
                  <dt>verified</dt>
                  <dd>on-chain attestation</dd>
                </div>
                <div>
                  <dt>checks</dt>
                  <dd>every operation</dd>
                </div>
              </dl>
            </article>
            <article className="card glass glass-react">
              <h3>Bounded compliance reveal</h3>
              <p>
                For authorized review, one named account can be disclosed: read-only,
                size-capped, never a bulk export.
              </p>
              <dl className="kv">
                <div>
                  <dt>scope</dt>
                  <dd>one account</dd>
                </div>
                <div>
                  <dt>access</dt>
                  <dd>allowlisted, expiring</dd>
                </div>
                <div>
                  <dt>output</dt>
                  <dd>read-only, capped</dd>
                </div>
              </dl>
            </article>
          </div>
        </section>

        <section className="section section-fit" id="how">
          <FitToScreen>
            <h2 className="reveal">How NoctFinance works.</h2>
            <div className="reveal"><ProtocolFigures /></div>
          </FitToScreen>
        </section>

        <PartnersSection />

        <BlogSection />

        {/* faq */}
        <section className="section" id="faq">
          <h2 className="reveal">Fair questions.</h2>
          <div className="faqs reveal">
            {FAQ_ITEMS.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </section>

        <WaitlistSection />
      </main>

      <SiteFooter />

      <Interactions />
      <GlassPointer />
    </>
  );
}
