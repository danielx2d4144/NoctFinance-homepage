const PARTNERS = [
  { name: "Crecimiento", file: "crecimiento.png" },
  { name: "horizen.io", file: "horizen-io.svg" },
  { name: "zkVerify", file: "zkverify.svg" },
  { name: "ZenFinance", file: "zenfinance.png" },
  { name: "Vanna Finance", file: "vanna-finance.svg" },
  { name: "Thrive", file: "thrive.png" },
] as const;

const BUILT_WITH = [
  { name: "Horizen Labs", file: "horizen-labs.svg" },
  { name: "Base", file: "base.svg" },
  { name: "DIA", file: "dia.svg" },
  { name: "Goldsky", file: "goldsky.svg" },
  { name: "Stork", file: "stork.png" },
  { name: "Sendly AI", file: "sendly-ai.svg" },
  { name: "Alchemy", file: "alchemy.svg" },
] as const;

type Logo = (typeof PARTNERS)[number] | (typeof BUILT_WITH)[number];

function LogoGroup({ logos, duplicate = false }: { logos: readonly Logo[]; duplicate?: boolean }) {
  return (
    <div className="partners-group" aria-hidden={duplicate || undefined}>
      {logos.map(({ name, file }) => (
        <img
          className="partner-logo"
          key={file}
          src={`/partners/${file}`}
          alt={name}
          decoding="async"
        />
      ))}
    </div>
  );
}

function LogoMarquee({
  label,
  logos,
  direction,
}: {
  label: string;
  logos: readonly Logo[];
  direction: "left" | "right";
}) {
  return (
    <div className="partners-row">
      <p className="partners-label">{label}</p>
      <div className="partners-marquee" role="group" aria-label={label}>
        <div className={`partners-track partners-track-${direction}`}>
          <LogoGroup logos={logos} />
          <LogoGroup logos={logos} duplicate />
        </div>
      </div>
    </div>
  );
}

export function PartnersSection() {
  return (
    <section className="section partners-section" aria-labelledby="partners-title">
      <div className="reveal">
        <h2 id="partners-title">Built with a trusted ecosystem.</h2>
        <p className="partners-sub">
          The partners who stand with NoctFinance, and the infrastructure the protocol is built on.
        </p>
      </div>
      <div className="partners-rows reveal">
        <LogoMarquee label="PARTNERS" logos={PARTNERS} direction="left" />
        <LogoMarquee label="BUILT WITH" logos={BUILT_WITH} direction="right" />
      </div>
    </section>
  );
}
