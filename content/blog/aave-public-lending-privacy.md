---
title: "Aave Proved Public Lending Works. Now DeFi Needs Privacy."
slug: aave-public-lending-privacy
tag: EXPLAINER
excerpt: "Why the next challenge for onchain lending is not less verification. It is less unnecessary exposure."
order: 5
featured: false
coverImage: /blog/aave-public-lending-privacy.webp
---

Why the next challenge for onchain lending is not less verification. It is less unnecessary exposure.

Aave proved that lending can work in public.

Its model made onchain lending legible, composable, and programmable. Users can inspect the rules. Applications can read market data. Smart contracts can enforce lending conditions with public state.

That is a major achievement for DeFi.

But it also exposes the next problem the industry needs to solve.

Why should using a lending market require a borrower to create a permanently public financial profile?

In the public DeFi model, verification and disclosure are often bundled together. To make a rule enforceable, the position is exposed. Collateral, debt, account health, and liquidation risk can become visible to anyone with an address and an interface.

A protocol needs to verify that a loan is safe. It does not need the whole internet to see the borrower's complete financial position.

That is the privacy challenge DeFi has not yet solved at the same scale that it solved transparent lending.

## Aave made the mechanics visible.

Publicly visible state is not an accident in today's DeFi model. It is one way open systems provide assurance.

Aave's developer documentation shows how applications can query a user's supplied assets, borrowed assets, and account health. Its user market state example includes net worth, health factor, total collateral, total debt, available borrowing capacity, liquidation threshold, and loan to value ratio.

For a lending market, those values are useful. They help applications assess whether a position is within the protocol's rules. They support monitoring and automation. They make the mechanics of the market visible.

Aave is not unique in this respect. This is not an allegation that Aave has a flaw. It is a design consequence of lending systems that use public onchain state as the shared input for verification.

## The issue is larger than one protocol.

Today's public lending architecture makes a borrower's risk data available because the system needs to verify the rules. But making rules verifiable and making the full position public are not the same requirement.

## A loan position is not harmless metadata.

A lending position can say much more than an address borrowed an asset.

Depending on the market and the chain, an observer may be able to see or infer the assets supplied as collateral, the assets and size of the debt, the relationship between collateral and debt, health factor or another risk metric, potential liquidation thresholds, and a history of interactions that helps put the position in context.

A wallet address is not automatically a legal name. Attribution can be uncertain and should never be overstated. But privacy is not only about whether a name appears next to an address.

Public activity can accumulate into a financial profile.

An address can be shared in a public post. It can receive a payment from a known entity. It can interact with an identifiable service. Its transactions can connect it to other addresses. Even without a confirmed real world identity, a continually visible position can reveal strategy, behavior, and changing risk appetite.

Ethereum documentation explains that public block explorers can show an account's address, ETH balance, token holdings, and transaction history. Ethereum's privacy roadmap also identifies privacy leakage across reads, writes, and network access as a persistent problem.

For a borrower, this is not abstract.

A change in health factor can be a signal. A large collateral deposit can be a signal. A repeated change in a borrowing position can be a signal. The ledger is doing what it was designed to do: recording state transparently. But the financial consequences of that visibility need more scrutiny than saying the address is pseudonymous.

## Transparency has value. Total disclosure does not automatically follow.

This is not an argument against verifiability.

A lending protocol needs enforceable collateral rules. It needs to reject invalid borrowing actions. It needs to determine whether a position still meets the conditions under which it can remain open. Participants deserve assurance that the market is following its rules.

The more useful question is this.

What is the minimum information a protocol must receive to enforce the rule correctly?

Consider a collateral test. The protocol may need the answer to one specific question.

Does this position meet the required collateral condition?

That question is not the same as this.

What are all of this borrower's assets, debts, risk metrics, and historical interactions?

Yet conventional public state designs make the second set of information available in order to answer the first question.

Privacy engineering starts by challenging that assumption. The burden should not be on the borrower to justify why their entire financial position should stay private. The burden should be on the system to justify every disclosure it requires.

## Prove the condition, not the position.

Zero knowledge proofs make a different model possible.

A zero knowledge proof allows one party to prove that a statement is true without revealing the underlying facts used to prove it. For lending, a proof could be designed around a specific rule.

Instead of publishing the full position so a contract can calculate the result publicly, a borrower could provide proof that the required collateral condition is satisfied.

The verifier checks the proof. The rule remains enforceable. The system does not need to make every raw input the default public output.

The difference is straightforward.

The public position model publishes collateral and debt so the system can check the rule. A proof based model can verify that the collateral rule is satisfied without automatically publishing every input.

The public position model makes account risk data broadly visible. A proof based model returns the specific verification result required by the protocol.

The public position model treats visibility as the source of assurance. A proof based model treats cryptographic validity as the source of assurance.

Private lending is not simple. Zero knowledge proofs do not remove every privacy problem.

A credible design still needs to answer hard questions. What exactly is being proven? How is state represented? How are invalid proofs rejected? What remains visible at settlement? What can leak through timing, transaction amounts, gas patterns, access providers, bridges, or related addresses? How should legitimate disclosure requirements be handled without treating mass default exposure as the baseline?

Those are difficult engineering questions. They are also the questions that separate meaningful privacy from a marketing label.

## The challenge to DeFi's biggest lending protocols.

Aave and other public lending markets have shown that users can trust code enforced lending rules, that liquidity can coordinate onchain, and that financial markets can be composable.

The next challenge is to separate rule verification from universal position visibility.

Public transparency is often treated as an unquestioned virtue in DeFi. It is valuable when it makes protocol rules inspectable and outcomes verifiable. It becomes a default data exposure policy when it reveals more about borrowers than is necessary to enforce those rules.

Large lending protocols should confront four questions.

Can a collateral requirement be verified without publishing the borrower's full position?

Can liquidation logic remain enforceable without making a user's changing risk profile public surveillance data?

Can protocol accountability coexist with selective disclosure at the participant level?

Can privacy be built into market architecture rather than added later as an optional external layer?

The industry has cryptographic tools that can be used to investigate these questions. The question is whether privacy will be treated as infrastructure or as a feature that was too inconvenient to build into public by default systems.

## Privacy is not a request for opacity.

The predictable objection is that privacy makes systems harder to audit or reduces accountability.

That would be a valid concern if the alternative was to replace verifiable rules with private promises. It is not.

The goal is to preserve the protocol's ability to enforce its conditions while changing what must be disclosed to demonstrate compliance. A valid proof should still be verified. An invalid action should still fail. The protocol's rules should still be clear. Security assumptions still need to be stated, tested, reviewed, and scrutinized.

Privacy is not asking users to trust a black box.

It is asking the protocol to verify the conclusion without demanding the entire file.

Ethereum's privacy roadmap describes private proving and selective disclosure. The network can verify identity, eligibility, or data while revealing only the minimum information necessary. That principle is just as relevant to financial positions as it is to identity.

A borrower does not need a promise that no rule can be checked. They need a system that can check the rule without publishing every financial detail by default.

## A more ambitious standard for onchain lending.

NoctFinance is not saying Aave failed. We are saying that its success has revealed the next problem to solve.

Public lending has proven that transparent and composable markets can work. The next generation of lending infrastructure should prove that verifiable markets do not require permanently public financial profiles.

The standard should be higher than the protocol can inspect it.

The protocol should receive the evidence it needs. The borrower should keep the information it does not.

That is the design space NoctFinance is exploring. We are developing privacy preserving lending infrastructure for onchain markets and exploring how zero knowledge proofs can verify collateralization and lending conditions without default publication of the underlying position data.

Aave helped establish the public lending model. DeFi now needs to build beyond it.

Private by default. Provable on demand.

## Sources and further reading

Aave Protocol Documentation. User Positions. https://aave.com/docs/aave-v3/markets/positions

Ethereum.org. Block explorers. https://ethereum.org/developers/docs/data-and-analytics/block-explorers/

Ethereum.org. The privacy roadmap for Ethereum. https://ethereum.org/roadmap/privacy/

Zcash. What are zero knowledge proofs? https://z.cash/learn/what-are-zero-knowledge-proofs/

Elbaz et al. A survey on Ethereum pseudonymity: Techniques, challenges, and future directions. Journal of Network and Computer Applications. 2024. https://doi.org/10.1016/j.jnca.2024.104019

Sources accessed 31 August 2026. Aave is cited as a documented example of public lending position data. This article does not allege a security, legal, or operational deficiency in Aave or any other protocol.
