---
title: "Private Inside: What NoctFinance Keeps Off the Public Record"
slug: private-inside
tag: EXPLAINER
excerpt: "Public lending markets put your whole position on display. Anyone with your wallet address can look up what you supplied, what you owe, and how close you are to liquidation."
order: 4
featured: false
coverImage: /blog/private-inside.webp
---

Public lending markets put your whole position on display. Anyone with your wallet address can look up what you supplied, what you owe, and how close you are to liquidation.

NoctFinance is built the other way round. This post sets out what the protocol keeps private, what it cannot hide, and where the line sits.

## What is private

NoctFinance's lending logic runs inside Vela, Horizen Labs' confidential execution platform, inside an AWS Nitro Enclave — a sealed hardware environment. Your position exists only inside that enclave and in encrypted state outside it.

That means the following never appear on the public record:

- Your positions and balances
- Your supply shares and your debt
- Which assets you have flagged as collateral

- Your position's health — how close you are to liquidation

Your requests are encrypted on your device before they are sent, and the events the protocol sends back are encrypted for you alone. Even the sizes are padded, so a message's size does not give away an amount's size. Detailed error messages never leave the enclave either — the public record shows only a generic success or rejected status.

Every result the enclave produces is signed by the attested enclave and verified on-chain before it settles. The chain checks that the right code ran in a genuine enclave — not your numbers.

## What is public

Privacy on NoctFinance has a boundary, and we would rather state it than hide it. The honest summary is this: no public link between your wallet and Noct activity; amounts are visible where funds cross into Vela.

When funds cross into or out of Vela — a deposit, a withdrawal, a liquidation payment or a claim — that crossing is public: token, amount, recipient wallet and timing, visible to anyone watching the chain. The chain also records that the protocol's state changed, as an encrypted state root: proof that something updated, with nothing readable inside it. Who sent a request, and what type it was, is public too — but not the amounts inside it.

## One loan, seen from outside

Walk through an ordinary deposit and borrow, watched the way an outside observer would watch it.

First, you deposit. Your funds cross into Vela, and that crossing is public: token, amount, your wallet and the time are all on the record. An observer sees money go in. What they do not see is what happens next — whether those funds sit as cash, earn as supply, or get flagged as collateral. That is decided inside the enclave, and none of it is published.

Next, you borrow. Your request travels encrypted, so its contents are not readable on the way. The chain records that a request was sent, what type it was, and that state changed — an encrypted root showing something updated and nothing about what. Inside the enclave, the protocol checks your collateral and health before approving anything. Then the borrowed funds cross back out to your wallet, publicly: token, amount, recipient, timing.

So the observer's picture has two bookends and no middle: funds entered, funds left. The position those movements created, the debt against it, the collateral backing it, its distance from liquidation — none of that ever leaves the enclave in readable form.

## Why this matters

On a public lending market, a position's health is public information, and health is exactly what other people trade on. Anyone watching can see a position weakening, its liquidation threshold approaching, and position themselves around it. The borrower never shared that information — the design publishes it by default.

Keeping health, debt and collateral inside the enclave removes that audience. Your position can still be liquidated if it breaches the rules — the checks run on every operation — but it cannot be watched or anticipated from the public record while it is healthy. Privacy here is not cosmetic: it is the difference between a financial position and a public broadcast.

## Liquidations, without a public target list

Liquidations work without exposing borrowers. When a liquidator asks which positions can be liquidated, the answer comes back as an encrypted event to that liquidator alone, and it names targets by hashed candidate IDs — never by wallet address. There is no public list of positions in trouble for anyone to browse.

## The compliance reveal — bounded by design

Private by default does not mean answerable to no one. NoctFinance has a built-in compliance report, and the code limits it hard:

- It covers one named account only — nothing about any other user

- It is read-only
- It is capped at 32 KB
- It can only be produced for an authority address on an expiring allowlist, gated on-chain by the NoctAuthorityChecker contract

The report contains that one account's cash per asset, supply shares, debt and collateral flags. The checker contract cannot read private state — it only answers whether an address is eligible to ask. A reveal is not published on-chain.

## What can still be estimated

We will not claim nothing leaks. Two estimation routes are documented in our own review of the code. A liquidation payment is public and liquidations repay at most 50% of a debt at a time, so an observer can estimate a liquidated debt's size. And when seized collateral is withdrawn, that public amount plus the public price can be used to estimate the position's size. What never appears in any public output is the borrower's address — the estimates attach to a payment, not to a named position.

## Three questions, answered straight

Is my wallet linked to my position? No. There is no public link between your wallet and your Noct activity. The chain sees funds cross into and out of Vela; it does not publish which position those crossings belong to.

Can anyone see my debt? No. Your debt lives inside the enclave and in encrypted state outside it. It never appears on the public record.

Who can ever see my account? Only through the bounded compliance reveal: one named account, read-only, capped at 32 KB, produced only for an authority address on an expiring allowlist — never published on-chain. No bulk export, no browsing other users.

That is the model: positions private inside the enclave, crossings visible at the boundary, a compliance reveal narrow by construction, not by promise.

Private by default. Auditable by design.
