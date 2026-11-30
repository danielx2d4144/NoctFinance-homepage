import { Interactions } from "./interactions";
import { GlassPointer } from "./glass-pointer";
import { WaitlistForm } from "./waitlist-form";
import { BrandWordmark } from "./brand-wordmark";
import { SocialLinks } from "./social-links";
import { SocialDock } from "./social-dock";
import { Explainer } from "./explainer";
import { CONTACT_EMAIL, VELA_DOCS } from "./site";

const NAV_LINKS = [
  { href: "#privacy", label: "Privacy" },
  { href: "#spec", label: "Protocol" },
  { href: "#how", label: "How it works" },
  { href: "#faq", label: "FAQ" },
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
    <details className="glass glass-react reveal">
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
          {/* The article is dropped at phone width — see .cta-the. Kept in the
              markup rather than swapped at runtime so SSR ships one string. */}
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
            </nav>
          </details>
        </header>
      </div>

      <main id="top">
        {/* hero */}
        <section className="hero" id="hero">
          <h1 className="reveal">
            Lend and borrow on-chain —{" "}
            <span className="decrypt-wrap">
              <span className="decrypt" id="decrypt" data-text="without broadcasting">
                without broadcasting
              </span>
              <span className="grad-underline" id="underline" />
            </span>{" "}
            your balance sheet.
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

        {/* how privacy works */}
        <section className="section" id="privacy">
          <div className="split">
            <div className="reveal">
              <h2>
                Private inside.
                <br />
                Settled in public.
              </h2>
              <p className="body">
                Requests are encrypted on your device and executed inside an AWS Nitro
                Enclave. The enclave signs each result, and smart contracts verify that
                signature before anything settles.
              </p>
            </div>
            <div className="visibility glass reveal">
              <dl className="vis">
                <div className="vis-row vis-private">
                  <dt>Private</dt>
                  <dd>
                    Positions, balances, debt, collateral and health. Held encrypted
                    inside the enclave.
                  </dd>
                </div>
                <div className="vis-row vis-public">
                  <dt>Public</dt>
                  <dd>
                    Deposits and withdrawals: token, amount and timing, where funds cross
                    into Vela.
                  </dd>
                </div>
                <div className="vis-row vis-reveal">
                  <dt>Revealable</dt>
                  <dd>
                    One named account, read-only, to an allowlisted authority. Never a
                    bulk export.
                  </dd>
                </div>
              </dl>
              <p className="vis-foot">
                No public link between your wallet and Noct activity; amounts are visible
                where funds cross into Vela.
              </p>
            </div>
          </div>
        </section>

        {/* spec sheet */}
        <section className="section" id="spec">
          <h2 className="reveal">
            Private by default.
            <br />
            Auditable by design.
          </h2>
          <div className="grid3">
            <article className="card glass glass-react reveal">
              <span className="grad-tick" />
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
            <article className="card glass glass-react reveal">
              <span className="grad-tick" />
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
            <article className="card glass glass-react reveal">
              <span className="grad-tick" />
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

        {/* how it works — one loan, step by step */}
        <section className="section" id="how">
          <h2 className="reveal">Follow one loan.</h2>
          <p className="body reveal">
            What you do, what happens inside the enclave, and what anyone watching the
            chain can see, at each step.
          </p>
          <div className="reveal">
            <Explainer />
          </div>
        </section>

        {/* faq */}
        <section className="section" id="faq">
          <h2 className="reveal">Fair questions.</h2>
          <div className="faqs">
            {FAQ_ITEMS.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </section>

        {/* waitlist */}
        <section className="section closing" id="waitlist">
          <div className="closing-panel glass glass-react reveal">
            <h2>The quiet money market.</h2>
            <p className="status-line">
              contracts live on Base Sepolia · app joins Vela testnet next · independent
              audit pending
            </p>
            <WaitlistForm />
            <p className="tiny">
              We send one confirmation link first — nothing is stored until you
              click it. Then one email, once, when testnet goes live. No
              trackers, no sharing, unsubscribe in a click.
            </p>
          </div>
        </section>
      </main>

      {/* Two tiers: contact channels, then the existing legal/nav strip. The
          email and the two icons would make four items in the old one-line
          space-between row, which crowds badly before it wraps. */}
      <div className="footer-wrap">
        <div className="footer-contact">
          <span className="footer-label">get in touch</span>
          <a className="footer-mail" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <SocialLinks />
        </div>

        <footer className="footer">
          <span>NoctFinance © 2026</span>
          <nav>
            <a href="#privacy">privacy</a>
            <a href="#spec">protocol</a>
            <a href={VELA_DOCS} target="_blank" rel="noopener noreferrer">
              vela docs
            </a>
            <a href="/cookies">cookies</a>
            <a href="https://drive.google.com/drive/folders/18C6fGByZtw_a94sECko-e4sZ7bYu1vX7?usp=sharing" target="_blank" rel="noopener noreferrer">
              media kit
            </a>
          </nav>
          <span className="foot-sig">signal / noise — private by default, auditable by design</span>
        </footer>
      </div>

      <SocialDock />
      <Interactions />
      <GlassPointer />
    </>
  );
}
