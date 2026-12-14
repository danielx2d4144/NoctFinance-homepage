---
title: "NoctFinance Is Live on Base Sepolia Testnet"
slug: live-on-base-sepolia-testnet
tag: PRODUCT
excerpt: "NoctFinance has reached its first public milestone: our contracts are deployed and verified on Base Sepolia, the testnet where the protocol will first run in the open."
order: 3
featured: true
coverImage: /blog/live-on-base-sepolia-testnet.webp
---

NoctFinance has reached its first public milestone: our contracts are deployed and verified on Base Sepolia, the testnet where the protocol will first run in the open.

## What is on-chain

On 22 November 2026, NoctFinance's five contracts were deployed and verified on Base Sepolia:

- NoctTrigger — delivers outside facts, such as prices and payment outcomes, to the application inside Vela

- DIAOracleAdapter — checks prices for freshness and sanity before they can reach the protocol

- NoctPriceSource — holds the latest prices the protocol reads

- NoctAuthorityChecker — gates the bounded compliance reveal, through an expiring allowlist of authority addresses

- OperationsTreasury — reimburses gas for defined operations from a governance-funded balance

The lending application itself — accounts, positions, interest, liquidations — runs inside Vela, Horizen Labs' confidential execution platform, in an AWS Nitro Enclave. The contracts above are the part that lives on Base, at the boundary between the public chain and the enclave.

## The market, as it stands

The testnet market has three assets. USDC is the borrowable asset and can also be posted as collateral. ETH and ZEN are collateral only.

Opening an account takes a minimum first deposit of 20 USDC. The current build is capped at 256 accounts. That cap is a testnet limit, set for a controlled first run — it is the scale of this build, not the scale of the protocol's ambition.

## How a price reaches the protocol

A lending protocol is only as sound as the prices it lends against, and the enclave cannot go and fetch prices itself — it has no connection to the outside world. So prices travel a deliberate path, with a check at every step.

It starts with DIA, the price source for this testnet. A keeper bot reads DIA prices and writes them into NoctPriceSource, the contract that holds the latest price for each asset, roughly every five minutes. Fresh prices alone are not enough, though, so DIAOracleAdapter stands in front of the application: before a snapshot of prices can be used, the adapter enforces freshness and sanity guards on it. A price that is too old — the adapter works to a one-hour freshness window — or that fails the sanity checks does not get through. A stale price fails closed rather than being used, which means the protocol would rather pause than lend against a number it cannot trust. Only then does a snapshot reach the application inside the enclave, where the health checks on every borrow are run against it.

Three contracts and a keeper for one price sounds like a lot of machinery. It is the cost of lending against numbers that arrive from outside a sealed environment — and of being able to say exactly where every price the protocol used came from, and what checked it on the way in.

## What the testnet phase is for

Testnet is where a protocol stops being a design and starts being a system other people can touch. This phase is deliberately controlled. The build is capped at 256 accounts and opening one takes a minimum first deposit of 20 USDC — small enough to be accessible, structured enough that the first run is a real test rather than a free-for-all.

The point of running at this scale first is to watch the whole machine work in the open: deposits and withdrawals crossing the boundary, prices arriving on their path, borrows health-checked inside the enclave, the compliance machinery in place. What we learn from a controlled first run — from the system's behaviour and from the first users' feedback — is what gets fixed and hardened before any mainnet conversation. Testnet funds are test funds, and that is precisely why this is the right place to find out what breaks.

## What happens next

One step remains before the application itself is live on Vela's testnet, and it is not ours to perform: deployment of the application on Vela is carried out by the Vela team. The contracts are on Base Sepolia today; the application enters Vela's testnet once the Vela team deploys it. We will announce that the moment it happens — and not before.

The protocol arriving at that step has already been through three rounds of review with the Vela team, with every mandatory fix verified in code. That is a platform review, and we describe it as exactly that — it is not an independent audit, and we will not call it one.

When the application is deployed, access starts with the waitlist. Joining it now is what puts you at the front of the first controlled run.

Join the waitlist

The waitlist is where testnet access will start. If you want to be among the first to lend and borrow without broadcasting your balance sheet, join the waitlist at noctfinance.xyz.

Contracts live. Enclave next.
