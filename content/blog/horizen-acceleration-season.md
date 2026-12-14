---
title: "NoctFinance in the Horizen Acceleration Season: Six Weeks That Changed Our Architecture"
slug: horizen-acceleration-season
tag: ECOSYSTEM
excerpt: "On 4 September 2026, NoctFinance announced it had been selected for the Horizen Acceleration Season, posting: \"Excited to announce that @Noct_finance has been selected for the @horizenglobal Acceleration Season with @crecimientoar! Over the next 6 weeks, we'll be heads down building.\""
order: 2
featured: true
coverImage: /blog/horizen-acceleration-season.webp
---

## Getting in.

On 4 September 2026, NoctFinance announced it had been selected for the Horizen Acceleration Season, posting: "Excited to announce that @Noct_finance has been selected for the @horizenglobal Acceleration Season with @crecimientoar! Over the next 6 weeks, we'll be heads down building."

The season was a six-week, fully online accelerator co-run by Crecimiento and Horizen, for startups building on Vela — Horizen's confidential compute layer. It ran from 7 September to 15 October 2026. The final cohort was 11 startups from 6 countries across 3 continents, every one of them building a product with sensitive logic that needs to stay private and results that need to be verifiable. That is exactly the problem NoctFinance exists to solve, so we were in the right room.

## The six weeks.

The program was structured in three movements — Build, Grow, Show — and it was not light. Six masterclasses. Six group mentoring sessions. Four rounds of office hours. More than 30 hours of one-to-one mentoring across the cohort. For NoctFinance, the most valuable hours were the ones spent paired with Horizen's engineers, working through our integration with Vela directly with the team that built the platform.

That pairing mattered because of what it forced us to confront. We had entered the season with a working design and a clear point of view: lending positions should not be public by default. What we had not yet settled, honestly, was the execution layer underneath that point of view. The season settled it.

## The architecture move.

We entered the program with a zero-knowledge design. Working directly with Horizen's engineers, we moved NoctFinance's execution to trusted execution environments on Vela — the architecture we are building on today.

This was not a rebrand. It changed what the product is. Under the old design, privacy came from proofs constructed around each lending condition. Under Vela, NoctFinance's lending logic runs inside a confidential environment where positions, balances, debt and health are never public in the first place, while the results still settle on-chain where anyone can verify that settlement happened. The privacy model got simpler to explain and harder to argue with: the data is not published and then protected — it is never published at all.

Crecimiento's own season recap records the change in one line: "Noct Finance tripled its waitlist and moved from a zero-knowledge design to TEEs on Vela."

The waitlist point deserves its own sentence. Six weeks of building in the open, with a real product taking shape week by week, tripled the NoctFinance waitlist during the season. People were not responding to a promise. They were responding to a product becoming visible.

## Demo Day.

The season closed on 15 October 2026 with Demo Day. Nine of the eleven startups pitched live to a panel of VCs, angels and ecosystem leaders, with more than 500 people watching online. A week before, we had posted: "We're thrilled to present Noct Finance live on stage at the Horizen x Crecimiento Demo Day this October 15th! Private, confidential execution on Horizen Vela is here."

Pitching NoctFinance that day was a different experience from pitching it in September. In September we described an idea with an architecture still in motion. In October we presented a working confidential lending product, on the architecture we are launching with, to judges who could — and did — press on the details.

## One more thing we built.

During the season, NoctFinance also developed a platform extension that is now under evaluation as a native feature. That is exactly as much as we can say about it today, and we would rather say exactly that than dress it up. If it lands, we will write about it properly. If it doesn't, the work still made our own product better.

## What comes next.

The day after Demo Day, we posted our wrap: "It's a wrap. Massive thanks to the @crecimientoar team and @horizenglobal for an amazing Acceleration Season. We've built the engine for secure, encrypted lending now it's time to scale."

That is the honest summary. The engine exists. The contracts are deployed and verified on Base Sepolia, and the next milestone is the application going live on testnet — the step we are working toward now, and the reason the waitlist exists.

We are grateful to Horizen and Crecimiento for the opportunity, to the mentors and judges who challenged our assumptions, and to the ten other teams in the cohort building alongside us.

Private lending did not start for us in that season — but the NoctFinance we are launching was born in it.

Sources: Crecimiento, "Horizen Acceleration Season" program page and season recap (crecimiento.build); NoctFinance posts on X (@Noct_finance), September–October 2026.
