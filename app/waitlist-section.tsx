import { WaitlistForm } from "./waitlist-form";

export function WaitlistSection() {
  return (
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
          click it. Then one email, once, when testnet goes live. No trackers, no
          sharing, unsubscribe in a click.
        </p>
      </div>
    </section>
  );
}
