import { WaitlistForm } from "./waitlist-form";

export function WaitlistSection() {
  return (
    <section className="section closing" id="waitlist">
      <div className="closing-panel glass glass-react reveal">
        <h2>The quiet money market.</h2>
        <p className="status-line">Be first in when access opens.</p>
        <WaitlistForm />
        <p className="tiny">No spam. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}
