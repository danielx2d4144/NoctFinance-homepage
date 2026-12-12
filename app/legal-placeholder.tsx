export function LegalPlaceholder({ title }: { title: string }) {
  return (
    <>
      <div className="ambient" aria-hidden="true">
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
      </div>
      <main className="legal-placeholder-wrap">
        <article className="legal-placeholder glass glass-frosted reveal">
          <h1>{title}</h1>
          <p>This page is being prepared.</p>
        </article>
      </main>
    </>
  );
}
