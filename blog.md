NoctFinance Blog — All 5 Posts, Full Length, for Daniel's Review (7 Dec 2026)
Notes for Daniel (not part of any post):
- Post 1 is the original X article, verbatim, already full length. Open decision: publish as-is, or add a short closing note about the move from ZK to Vela.
- Posts 2–5 are expanded to proper reads: Post 2 ≈ 761 words (~4 min), Post 3 ≈ 819 words (~4 min), Post 4 ≈ 1,060 words (~5 min), Post 5 ≈ 843 words (~4 min).
- Post 2 fact-checked against Crecimiento's official recap + @Noct_finance's X posts (11 teams, 6 countries; Demo Day 500+ live).
- Post 3 background is brief and from OP's own site only — no invented employers, dates or quotes.
- Posts 4–5 facts trace to the verified facts document; no publication dates anywhere — yours to set.

POST 1 — Republished from X (verbatim)
Title: Aave Proved Public Lending Works. Now DeFi Needs Privacy.
Original: X Article by NoctFinance (@Noct_finance), 6:58 AM · Aug 31, 2026 · 7 min read
Link: https://x.com/Noct_finance/article/2094303798114091239
Cover image: aave-privacy-cover.jpg (the article's only image — dark green/black graphic: "NOCTFINANCE / POINT OF VIEW — Aave proved public lending works. Now DeFi needs privacy. Why a verifiable loan should not require a permanently public financial profile." Right side: "PUBLIC POSITION — COLLATERAL: VISIBLE, DEBT: VISIBLE, HEALTH FACTOR: VISIBLE, LIQUIDATION RISK: VISIBLE" → "WHAT THE PROTOCOL NEEDS — COLLATERAL CONDITION: VERIFIED")
Article text
Why the next challenge for onchain lending is not less verification. It is less unnecessary exposure.
Aave proved that lending can work in public.
Its model made onchain lending legible, composable, and programmable. Users can inspect the rules. Applications can read market data. Smart contracts can enforce lending conditions with public state.
That is a major achievement for DeFi.
But it also exposes the next problem the industry needs to solve.
Why should using a lending market require a borrower to create a permanently public financial profile?
In the public DeFi model, verification and disclosure are often bundled together. To make a rule enforceable, the position is exposed. Collateral, debt, account health, and liquidation risk can become visible to anyone with an address and an interface.
A protocol needs to verify that a loan is safe. It does not need the whole internet to see the borrower's complete financial position.
That is the privacy challenge DeFi has not yet solved at the same scale that it solved transparent lending.
Aave made the mechanics visible.
Publicly visible state is not an accident in today's DeFi model. It is one way open systems provide assurance.
Aave's developer documentation shows how applications can query a user's supplied assets, borrowed assets, and account health. Its user market state example includes net worth, health factor, total collateral, total debt, available borrowing capacity, liquidation threshold, and loan to value ratio.
For a lending market, those values are useful. They help applications assess whether a position is within the protocol's rules. They support monitoring and automation. They make the mechanics of the market visible.
Aave is not unique in this respect. This is not an allegation that Aave has a flaw. It is a design consequence of lending systems that use public onchain state as the shared input for verification.
The issue is larger than one protocol.
Today's public lending architecture makes a borrower's risk data available because the system needs to verify the rules. But making rules verifiable and making the full position public are not the same requirement.
A loan position is not harmless metadata.
A lending position can say much more than an address borrowed an asset.
Depending on the market and the chain, an observer may be able to see or infer the assets supplied as collateral, the assets and size of the debt, the relationship between collateral and debt, health factor or another risk metric, potential liquidation thresholds, and a history of interactions that helps put the position in context.
A wallet address is not automatically a legal name. Attribution can be uncertain and should never be overstated. But privacy is not only about whether a name appears next to an address.
Public activity can accumulate into a financial profile.
An address can be shared in a public post. It can receive a payment from a known entity. It can interact with an identifiable service. Its transactions can connect it to other addresses. Even without a confirmed real world identity, a continually visible position can reveal strategy, behavior, and changing risk appetite.
Ethereum documentation explains that public block explorers can show an account's address, ETH balance, token holdings, and transaction history. Ethereum's privacy roadmap also identifies privacy leakage across reads, writes, and network access as a persistent problem.
For a borrower, this is not abstract.
A change in health factor can be a signal. A large collateral deposit can be a signal. A repeated change in a borrowing position can be a signal. The ledger is doing what it was designed to do: recording state transparently. But the financial consequences of that visibility need more scrutiny than saying the address is pseudonymous.
Transparency has value. Total disclosure does not automatically follow.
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
Prove the condition, not the position.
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
The challenge to DeFi's biggest lending protocols.
Aave and other public lending markets have shown that users can trust code enforced lending rules, that liquidity can coordinate onchain, and that financial markets can be composable.
The next challenge is to separate rule verification from universal position visibility.
Public transparency is often treated as an unquestioned virtue in DeFi. It is valuable when it makes protocol rules inspectable and outcomes verifiable. It becomes a default data exposure policy when it reveals more about borrowers than is necessary to enforce those rules.
Large lending protocols should confront four questions.
Can a collateral requirement be verified without publishing the borrower's full position?
Can liquidation logic remain enforceable without making a user's changing risk profile public surveillance data?
Can protocol accountability coexist with selective disclosure at the participant level?
Can privacy be built into market architecture rather than added later as an optional external layer?
The industry has cryptographic tools that can be used to investigate these questions. The question is whether privacy will be treated as infrastructure or as a feature that was too inconvenient to build into public by default systems.
Privacy is not a request for opacity.
The predictable objection is that privacy makes systems harder to audit or reduces accountability.
That would be a valid concern if the alternative was to replace verifiable rules with private promises. It is not.
The goal is to preserve the protocol's ability to enforce its conditions while changing what must be disclosed to demonstrate compliance. A valid proof should still be verified. An invalid action should still fail. The protocol's rules should still be clear. Security assumptions still need to be stated, tested, reviewed, and scrutinized.
Privacy is not asking users to trust a black box.
It is asking the protocol to verify the conclusion without demanding the entire file.
Ethereum's privacy roadmap describes private proving and selective disclosure. The network can verify identity, eligibility, or data while revealing only the minimum information necessary. That principle is just as relevant to financial positions as it is to identity.
A borrower does not need a promise that no rule can be checked. They need a system that can check the rule without publishing every financial detail by default.
A more ambitious standard for onchain lending.
NoctFinance is not saying Aave failed. We are saying that its success has revealed the next problem to solve.
Public lending has proven that transparent and composable markets can work. The next generation of lending infrastructure should prove that verifiable markets do not require permanently public financial profiles.
The standard should be higher than the protocol can inspect it.
The protocol should receive the evidence it needs. The borrower should keep the information it does not.
That is the design space NoctFinance is exploring. We are developing privacy preserving lending infrastructure for onchain markets and exploring how zero knowledge proofs can verify collateralization and lending conditions without default publication of the underlying position data.
Aave helped establish the public lending model. DeFi now needs to build beyond it.
Private by default. Provable on demand.
Sources and further reading
Aave Protocol Documentation. User Positions. https://aave.com/docs/aave-v3/markets/positions
Ethereum.org. Block explorers. https://ethereum.org/developers/docs/data-and-analytics/block-explorers/
Ethereum.org. The privacy roadmap for Ethereum. https://ethereum.org/roadmap/privacy/
Zcash. What are zero knowledge proofs? https://z.cash/learn/what-are-zero-knowledge-proofs/
Elbaz et al. A survey on Ethereum pseudonymity: Techniques, challenges, and future directions. Journal of Network and Computer Applications. 2024. https://doi.org/10.1016/j.jnca.2024.104019
Sources accessed 31 August 2026. Aave is cited as a documented example of public lending position data. This article does not allege a security, legal, or operational deficiency in Aave or any other protocol.


POST 2 — EXPANDED DRAFT: The Horizen Acceleration Season
Title: NoctFinance in the Horizen Acceleration Season: Six Weeks That Changed Our Architecture
Category: ECOSYSTEM
Suggested date line: October 2026 (the season ended 15 Oct 2026)
The post
Getting in.
On 4 September 2026, NoctFinance announced it had been selected for the Horizen Acceleration Season, posting: "Excited to announce that @Noct_finance has been selected for the @horizenglobal Acceleration Season with @crecimientoar! Over the next 6 weeks, we'll be heads down building."
The season was a six-week, fully online accelerator co-run by Crecimiento and Horizen, for startups building on Vela — Horizen's confidential compute layer. It ran from 7 September to 15 October 2026. The final cohort was 11 startups from 6 countries across 3 continents, every one of them building a product with sensitive logic that needs to stay private and results that need to be verifiable. That is exactly the problem NoctFinance exists to solve, so we were in the right room.
The six weeks.
The program was structured in three movements — Build, Grow, Show — and it was not light. Six masterclasses. Six group mentoring sessions. Four rounds of office hours. More than 30 hours of one-to-one mentoring across the cohort. For NoctFinance, the most valuable hours were the ones spent paired with Horizen's engineers, working through our integration with Vela directly with the team that built the platform.
That pairing mattered because of what it forced us to confront. We had entered the season with a working design and a clear point of view: lending positions should not be public by default. What we had not yet settled, honestly, was the execution layer underneath that point of view. The season settled it.
The architecture move.
We entered the program with a zero-knowledge design. Working directly with Horizen's engineers, we moved NoctFinance's execution to trusted execution environments on Vela — the architecture we are building on today.
This was not a rebrand. It changed what the product is. Under the old design, privacy came from proofs constructed around each lending condition. Under Vela, NoctFinance's lending logic runs inside a confidential environment where positions, balances, debt and health are never public in the first place, while the results still settle on-chain where anyone can verify that settlement happened. The privacy model got simpler to explain and harder to argue with: the data is not published and then protected — it is never published at all.
Crecimiento's own season recap records the change in one line: "Noct Finance tripled its waitlist and moved from a zero-knowledge design to TEEs on Vela."
The waitlist point deserves its own sentence. Six weeks of building in the open, with a real product taking shape week by week, tripled the NoctFinance waitlist during the season. People were not responding to a promise. They were responding to a product becoming visible.
Demo Day.
The season closed on 15 October 2026 with Demo Day. Nine of the eleven startups pitched live to a panel of VCs, angels and ecosystem leaders, with more than 500 people watching online. A week before, we had posted: "We're thrilled to present Noct Finance live on stage at the Horizen x Crecimiento Demo Day this October 15th! Private, confidential execution on Horizen Vela is here."
Pitching NoctFinance that day was a different experience from pitching it in September. In September we described an idea with an architecture still in motion. In October we presented a working confidential lending product, on the architecture we are launching with, to judges who could — and did — press on the details.
One more thing we built.
During the season, NoctFinance also developed a platform extension that is now under evaluation as a native feature. That is exactly as much as we can say about it today, and we would rather say exactly that than dress it up. If it lands, we will write about it properly. If it doesn't, the work still made our own product better.
What comes next.
The day after Demo Day, we posted our wrap: "It's a wrap. Massive thanks to the @crecimientoar team and @horizenglobal for an amazing Acceleration Season. We've built the engine for secure, encrypted lending now it's time to scale."
That is the honest summary. The engine exists. The contracts are deployed and verified on Base Sepolia, and the next milestone is the application going live on testnet — the step we are working toward now, and the reason the waitlist exists.
We are grateful to Horizen and Crecimiento for the opportunity, to the mentors and judges who challenged our assumptions, and to the ten other teams in the cohort building alongside us.
Private lending did not start for us in that season — but the NoctFinance we are launching was born in it.
Sources: Crecimiento, "Horizen Acceleration Season" program page and season recap (crecimiento.build); NoctFinance posts on X (@Noct_finance), September–October 2026.

POST 3 — EXPANDED DRAFT: Welcoming OP as Chief Advisor
Title: Welcoming Opinder Preet Singh (OP) as Chief Advisor to NoctFinance
Suggested date line: December 2026
NoctFinance is pleased to welcome Opinder Preet Singh — known to most of the ecosystem simply as OP — as Chief Advisor.
Every protocol reaches a stage where the hardest questions stop being purely technical. The core of NoctFinance is built: a confidential lending market, powered by Horizen Vela, where balances and borrowing stay off the public record and compliance is built into the protocol. What decides whether a product like this succeeds from here is judgement — how the lending product is shaped, how risk is set, how privacy and compliance are held together, and how all of it is explained to the people who will use it, partner with it, and one day regulate it.
That is the work OP has spent his career doing. It is why he is joining us — and the appointment was a deliberate one.
A decade in digital assets
OP brings ten years in digital assets. On his own site, cryptosingh.si, where he works as Director of Product & AI, the ground he has covered is set out clearly: tokenised real-world assets, stablecoin rails, DeFi lending, and on-chain privacy.
Read separately, those are four different corners of the industry. Read together, they are the parts of it where money actually moves and where the design decisions carry real consequences. Tokenised assets and stablecoin rails are about representing value correctly and moving it reliably. DeFi lending is about rules for collateral and debt that hold up under stress. On-chain privacy is about deciding what the public record should and should not contain. A decade across all four is a specific kind of education, and it is the kind NoctFinance needs in the room.
He is, first, a product leader. His record is taking products from a blank page — an idea and a set of assumptions — to systems people trust with real value. That path runs through unglamorous work: defining what a product should do before anyone builds it, deciding which rules it enforces, and standing behind those decisions when the market tests them. Products that lend other people's money do not get to be careless at any of those steps.
Private lending, built before
Most relevant to us is where OP has been building most recently: Vanna Finance. Vanna is a credit layer where lenders supply liquidity and margin accounts borrow against it, under clear, protocol-enforced rules. It is lending designed around discipline — who can borrow, against what, and what happens when a position moves against them — with privacy built into the product rather than bolted on afterwards.
That matters because it is the same intersection NoctFinance occupies. OP has not only thought about private lending as a concept; he has built lending products in that space, with real users on the other side of the rules. When he challenges a design choice here, he is speaking from having made similar choices himself and lived with the results.
Why him, why now
Confidential lending is not only an engineering problem, and NoctFinance has never treated it as one. Our position is that privacy and compliance belong together: positions stay private, and the protocol stays auditable by design. Holding those two commitments at once is a product and risk discipline as much as a technical one.
Collateral rules decide who can borrow and how much. Liquidation design decides what happens, fairly and predictably, when positions go wrong. Risk settings decide how much stress the market can absorb. Compliance decides how the protocol answers to the outside world. Each of those has to be set correctly, and each has to be explained plainly — to users first, to partners, and one day to regulators. A confidential protocol that cannot explain itself will not be trusted, however good its cryptography is.
OP has spent ten years doing precisely that kind of product and risk work. That is the fit, and this — with the protocol built and the market taking shape — is the moment it counts most.
What he will do
As Chief Advisor, OP works with the team on three things.
First, product strategy: what NoctFinance builds next, and in what order. Second, lending and risk design: the collateral, liquidation, and risk choices that shape how the market behaves for everyone in it. Third, go-to-market: how the product is positioned and explained as it opens to users, so that what people hear about NoctFinance matches what it actually does.
And he will do the advisor's oldest job: challenge our assumptions. A small team building something new needs someone in the conversation who has seen lending products succeed and fail, and who will say so when a decision looks wrong. That is part of what we have asked him here for.
Welcome
Welcome aboard, OP. We are glad to have you in the room where the hard questions get asked — and we expect you to ask plenty of them.
Background source: OP's own site, cryptosingh.si (Director of Product & AI; ten years in digital assets — tokenised real-world assets, stablecoin rails, DeFi lending, on-chain privacy). OP's role at NoctFinance confirmed by the NoctFinance team.

POST 4 — EXPANDED: What stays private, what stays public
Title: Private Inside: What NoctFinance Keeps Off the Public Record
Category: EXPLAINER
Public lending markets put your whole position on display. Anyone with your wallet address can look up what you supplied, what you owe, and how close you are to liquidation.
NoctFinance is built the other way round. This post sets out what the protocol keeps private, what it cannot hide, and where the line sits.
What is private
NoctFinance's lending logic runs inside Vela, Horizen Labs' confidential execution platform, inside an AWS Nitro Enclave — a sealed hardware environment. Your position exists only inside that enclave and in encrypted state outside it.
That means the following never appear on the public record:
Your positions and balances
Your supply shares and your debt
Which assets you have flagged as collateral
Your position's health — how close you are to liquidation
Your requests are encrypted on your device before they are sent, and the events the protocol sends back are encrypted for you alone. Even the sizes are padded, so a message's size does not give away an amount's size. Detailed error messages never leave the enclave either — the public record shows only a generic success or rejected status.
Every result the enclave produces is signed by the attested enclave and verified on-chain before it settles. The chain checks that the right code ran in a genuine enclave — not your numbers.
What is public
Privacy on NoctFinance has a boundary, and we would rather state it than hide it. The honest summary is this: no public link between your wallet and Noct activity; amounts are visible where funds cross into Vela.
When funds cross into or out of Vela — a deposit, a withdrawal, a liquidation payment or a claim — that crossing is public: token, amount, recipient wallet and timing, visible to anyone watching the chain. The chain also records that the protocol's state changed, as an encrypted state root: proof that something updated, with nothing readable inside it. Who sent a request, and what type it was, is public too — but not the amounts inside it.
One loan, seen from outside
Walk through an ordinary deposit and borrow, watched the way an outside observer would watch it.
First, you deposit. Your funds cross into Vela, and that crossing is public: token, amount, your wallet and the time are all on the record. An observer sees money go in. What they do not see is what happens next — whether those funds sit as cash, earn as supply, or get flagged as collateral. That is decided inside the enclave, and none of it is published.
Next, you borrow. Your request travels encrypted, so its contents are not readable on the way. The chain records that a request was sent, what type it was, and that state changed — an encrypted root showing something updated and nothing about what. Inside the enclave, the protocol checks your collateral and health before approving anything. Then the borrowed funds cross back out to your wallet, publicly: token, amount, recipient, timing.
So the observer's picture has two bookends and no middle: funds entered, funds left. The position those movements created, the debt against it, the collateral backing it, its distance from liquidation — none of that ever leaves the enclave in readable form.
Why this matters
On a public lending market, a position's health is public information, and health is exactly what other people trade on. Anyone watching can see a position weakening, its liquidation threshold approaching, and position themselves around it. The borrower never shared that information — the design publishes it by default.
Keeping health, debt and collateral inside the enclave removes that audience. Your position can still be liquidated if it breaches the rules — the checks run on every operation — but it cannot be watched or anticipated from the public record while it is healthy. Privacy here is not cosmetic: it is the difference between a financial position and a public broadcast.
Liquidations, without a public target list
Liquidations work without exposing borrowers. When a liquidator asks which positions can be liquidated, the answer comes back as an encrypted event to that liquidator alone, and it names targets by hashed candidate IDs — never by wallet address. There is no public list of positions in trouble for anyone to browse.
The compliance reveal — bounded by design
Private by default does not mean answerable to no one. NoctFinance has a built-in compliance report, and the code limits it hard:
It covers one named account only — nothing about any other user
It is read-only
It is capped at 32 KB
It can only be produced for an authority address on an expiring allowlist, gated on-chain by the NoctAuthorityChecker contract
The report contains that one account's cash per asset, supply shares, debt and collateral flags. The checker contract cannot read private state — it only answers whether an address is eligible to ask. A reveal is not published on-chain.
What can still be estimated
We will not claim nothing leaks. Two estimation routes are documented in our own review of the code. A liquidation payment is public and liquidations repay at most 50% of a debt at a time, so an observer can estimate a liquidated debt's size. And when seized collateral is withdrawn, that public amount plus the public price can be used to estimate the position's size. What never appears in any public output is the borrower's address — the estimates attach to a payment, not to a named position.
Three questions, answered straight
Is my wallet linked to my position? No. There is no public link between your wallet and your Noct activity. The chain sees funds cross into and out of Vela; it does not publish which position those crossings belong to.
Can anyone see my debt? No. Your debt lives inside the enclave and in encrypted state outside it. It never appears on the public record.
Who can ever see my account? Only through the bounded compliance reveal: one named account, read-only, capped at 32 KB, produced only for an authority address on an expiring allowlist — never published on-chain. No bulk export, no browsing other users.
That is the model: positions private inside the enclave, crossings visible at the boundary, a compliance reveal narrow by construction, not by promise.
Private by default. Auditable by design.

POST 5 — EXPANDED: Contracts live on Base Sepolia
Title: NoctFinance Is Live on Base Sepolia Testnet
Category: PRODUCT
NoctFinance has reached its first public milestone: our contracts are deployed and verified on Base Sepolia, the testnet where the protocol will first run in the open.
What is on-chain
On 22 November 2026, NoctFinance's five contracts were deployed and verified on Base Sepolia:
NoctTrigger — delivers outside facts, such as prices and payment outcomes, to the application inside Vela
DIAOracleAdapter — checks prices for freshness and sanity before they can reach the protocol
NoctPriceSource — holds the latest prices the protocol reads
NoctAuthorityChecker — gates the bounded compliance reveal, through an expiring allowlist of authority addresses
OperationsTreasury — reimburses gas for defined operations from a governance-funded balance
The lending application itself — accounts, positions, interest, liquidations — runs inside Vela, Horizen Labs' confidential execution platform, in an AWS Nitro Enclave. The contracts above are the part that lives on Base, at the boundary between the public chain and the enclave.
The market, as it stands
The testnet market has three assets. USDC is the borrowable asset and can also be posted as collateral. ETH and ZEN are collateral only.
Opening an account takes a minimum first deposit of 20 USDC. The current build is capped at 256 accounts. That cap is a testnet limit, set for a controlled first run — it is the scale of this build, not the scale of the protocol's ambition.
How a price reaches the protocol
A lending protocol is only as sound as the prices it lends against, and the enclave cannot go and fetch prices itself — it has no connection to the outside world. So prices travel a deliberate path, with a check at every step.
It starts with DIA, the price source for this testnet. A keeper bot reads DIA prices and writes them into NoctPriceSource, the contract that holds the latest price for each asset, roughly every five minutes. Fresh prices alone are not enough, though, so DIAOracleAdapter stands in front of the application: before a snapshot of prices can be used, the adapter enforces freshness and sanity guards on it. A price that is too old — the adapter works to a one-hour freshness window — or that fails the sanity checks does not get through. A stale price fails closed rather than being used, which means the protocol would rather pause than lend against a number it cannot trust. Only then does a snapshot reach the application inside the enclave, where the health checks on every borrow are run against it.
Three contracts and a keeper for one price sounds like a lot of machinery. It is the cost of lending against numbers that arrive from outside a sealed environment — and of being able to say exactly where every price the protocol used came from, and what checked it on the way in.
What the testnet phase is for
Testnet is where a protocol stops being a design and starts being a system other people can touch. This phase is deliberately controlled. The build is capped at 256 accounts and opening one takes a minimum first deposit of 20 USDC — small enough to be accessible, structured enough that the first run is a real test rather than a free-for-all.
The point of running at this scale first is to watch the whole machine work in the open: deposits and withdrawals crossing the boundary, prices arriving on their path, borrows health-checked inside the enclave, the compliance machinery in place. What we learn from a controlled first run — from the system's behaviour and from the first users' feedback — is what gets fixed and hardened before any mainnet conversation. Testnet funds are test funds, and that is precisely why this is the right place to find out what breaks.
What happens next
One step remains before the application itself is live on Vela's testnet, and it is not ours to perform: deployment of the application on Vela is carried out by the Vela team. The contracts are on Base Sepolia today; the application enters Vela's testnet once the Vela team deploys it. We will announce that the moment it happens — and not before.
The protocol arriving at that step has already been through three rounds of review with the Vela team, with every mandatory fix verified in code. That is a platform review, and we describe it as exactly that — it is not an independent audit, and we will not call it one.
When the application is deployed, access starts with the waitlist. Joining it now is what puts you at the front of the first controlled run.
Join the waitlist
The waitlist is where testnet access will start. If you want to be among the first to lend and borrow without broadcasting your balance sheet, join the waitlist at noctfinance.xyz.
Contracts live. Enclave next.
Facts in this post: contract deployment and verification on Base Sepolia, 22 November 2026 (deployment records, verified on-chain); asset roles, price path, account cap and minimum deposit from the protocol code and the verified facts document (website-facts-2026-11-30).