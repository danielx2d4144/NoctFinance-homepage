"use client";

import { useEffect, useRef, useState } from "react";

/**
 * "Follow one loan" — the product walked through one operation at a time, with
 * three columns per step: who acts, what happens inside the enclave, and what
 * anyone watching the chain can see.
 *
 * Every line traces to the code-verified fact sheet (website-facts, §2–§4).
 * The third column is the point of the section, so it states leaks plainly:
 * the liquidation step says outright that the payment is public.
 *
 * No-JS behaviour: the server renders every step, stacked, with the tab strip
 * hidden. After mount the strip appears and only the active step shows. State
 * starts as "not enhanced" on both server and client, so hydration matches.
 */

type Step = {
  id: string;
  tab: string;
  actor: string;
  does: string;
  inside: string;
  observer: string;
  /** Short note on what the observer cannot learn. */
  hidden: string;
};

const STEPS: Step[] = [
  {
    id: "deposit",
    tab: "Deposit",
    actor: "You do",
    does: "Send USDC, ETH or ZEN to Vela's custody contract. Your first deposit opens your account.",
    inside:
      "The enclave credits the amount to your encrypted account state. Nothing is written in the clear.",
    observer: "The token, the amount and the time of the deposit.",
    hidden: "Your resulting position and anything you do next.",
  },
  {
    id: "borrow",
    tab: "Borrow",
    actor: "You do",
    does: "Encrypt a borrow request on your device and send it through Vela. Only the enclave can read it.",
    inside:
      "The enclave decrypts the request and checks your collateral and health against the latest price. It rejects the borrow if the position would be undercollateralized or the price is stale.",
    observer:
      "That an encrypted state update happened, and a generic success or rejection. The requesting wallet is not visible.",
    hidden: "The amount, your collateral, your debt and your health.",
  },
  {
    id: "withdraw",
    tab: "Withdraw",
    actor: "You do",
    does: "Ask to withdraw cash or supplied funds. The request is encrypted like any other.",
    inside:
      "The enclave runs the health check as if the withdrawal had already happened, and refuses it if the position would fail. Approved funds leave custody for your wallet.",
    observer:
      "The token, the amount, the destination wallet and the time, because funds cross out of Vela here.",
    hidden: "What is left in your account and what you owe.",
  },
  {
    id: "liquidation",
    tab: "Liquidation",
    actor: "A liquidator does",
    does: "Asks the enclave which accounts are liquidatable, then prepares and pays in two steps from pre-funded USDC. There are no flash loans.",
    inside:
      "The enclave returns the targets, named by hash, in an encrypted reply only the liquidator can open. It caps each liquidation at 50% of the debt and pays a bonus from the seized collateral.",
    observer:
      "The liquidation payment and the later collateral withdrawal. Together with the public price, they let an observer estimate the debt and position size.",
    hidden: "The borrower's address, which never appears in public output.",
  },
  {
    id: "reveal",
    tab: "Compliance reveal",
    actor: "An authority does",
    does: "An allowlisted authority requests a report on one named account. The allowlist is on-chain and its entries expire.",
    inside:
      "The enclave checks the authority, then builds a read-only report for that account only: cash, supply, debt, collateral flags and pending operations, capped at 32 KB.",
    observer: "Nothing about positions. This code does not publish a reveal on-chain.",
    hidden: "Every other account. There is no bulk export.",
  },
];

export function Explainer() {
  const [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => setEnhanced(true), []);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % STEPS.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + STEPS.length) % STEPS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = STEPS.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className={`explainer${enhanced ? " is-enhanced" : ""}`}>
      <div className="ex-tabs" role="tablist" aria-label="Steps in the life of a loan">
        {STEPS.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`ex-tab-${s.id}`}
            aria-selected={active === i}
            aria-controls={`ex-panel-${s.id}`}
            tabIndex={active === i ? 0 : -1}
            className="ex-tab"
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <span className="ex-tab-n">{i + 1}</span>
            {s.tab}
          </button>
        ))}
      </div>

      <div className="ex-stage glass">
        {STEPS.map((s, i) => (
          <article
            key={s.id}
            id={`ex-panel-${s.id}`}
            role={enhanced ? "tabpanel" : undefined}
            aria-labelledby={enhanced ? `ex-tab-${s.id}` : undefined}
            hidden={enhanced && active !== i}
            className="ex-panel"
          >
            <h3 className="ex-title">
              <span className="ex-title-n">{i + 1}</span>
              {s.tab}
            </h3>
            <div className="ex-cols">
              <section className="ex-col">
                <h4>{s.actor}</h4>
                <p>{s.does}</p>
              </section>
              <section className="ex-col">
                <h4>Inside the enclave</h4>
                <p>{s.inside}</p>
              </section>
              <section className="ex-col ex-observer">
                <h4>What an observer sees</h4>
                <p>{s.observer}</p>
                <p className="ex-hidden">
                  <span>Stays hidden</span>
                  {s.hidden}
                </p>
              </section>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
