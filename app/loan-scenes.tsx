"use client";

import { useEffect, useRef, useState } from "react";

/**
 * "Follow one loan" — five animated scenes, one per step, on the same cast and
 * visual language as the boundary diagram (boundary-diagram.tsx):
 *
 *   actor  -->  Vela enclave (encrypted ledger + health gauge)  -->  Base chain
 *
 * The actor slot changes with the scene: your device, a liquidator, an
 * authority. Encrypted traffic is green and sealed; anything public is white;
 * the enclave's signed result is the lime seal. A You / Observer switch
 * redacts what an outsider cannot see.
 *
 * What each scene claims comes from the code-verified fact sheet:
 *  - deposits and withdrawals are custody crossings, public on-chain
 *  - a borrow or repay shows only that a request was processed and the state
 *    root changed
 *  - liquidation is two-phase, pre-funded, capped at 50% of the debt; the
 *    payment is public, so debt size can be estimated; the borrower is never named
 *  - a compliance reveal covers one named account, read-only, to an allowlisted
 *    authority, and is not published on-chain by this code
 * Amounts are samples and the section says so.
 *
 * Without JS every scene renders stacked. With reduced motion each shows its
 * finished frame.
 */

type SceneId = "deposit" | "borrow" | "withdraw" | "liquidation" | "reveal";
type Lens = "you" | "observer";

type Rect = { x: number; y: number; w: number; h: number };
type Pt = { x: number; y: number };
type Route = { start: Pt; w1: Pt; w2: Pt; w3: Pt };

type Layout = {
  id: "wide" | "tall";
  W: number;
  H: number;
  device: Rect;
  vault: Rect;
  chain: Rect;
  rowsX: number;
  rowsY: number;
  rowW: number;
  rowH: number;
  rowGap: number;
  gaugeX: number;
  gaugeW: number;
  slots: [number, number, number];
  signer: Pt;
  title: Pt;
  inLine: [number, number, number, number];
  outLine: [number, number, number, number];
  req: { start: Pt; d: Pt };
  seal: { start: Pt; d: Pt };
  note: { start: Pt; d: Pt };
  report: { start: Pt; d: Pt };
  fwd: Route;
  rev: Route;
  bypass: string;
  /** label anchoring inside the actor and chain nodes */
  stacked: boolean;
};

const WIDE: Layout = {
  id: "wide",
  W: 960,
  H: 412,
  device: { x: 16, y: 89, w: 176, h: 150 },
  vault: { x: 336, y: 16, w: 288, h: 330 },
  chain: { x: 768, y: 16, w: 176, h: 330 },
  rowsX: 352,
  rowsY: 76,
  rowW: 256,
  rowH: 38,
  rowGap: 8,
  gaugeX: 440,
  gaugeW: 140,
  slots: [118, 184, 296],
  signer: { x: 480, y: 296 },
  title: { x: 480, y: 46 },
  inLine: [192, 164, 336, 164],
  outLine: [624, 296, 768, 296],
  req: { start: { x: 200, y: 164 }, d: { x: 134, y: 0 } },
  seal: { start: { x: 480, y: 296 }, d: { x: 276, y: 0 } },
  note: { start: { x: 760, y: 296 }, d: { x: -128, y: 0 } },
  report: { start: { x: 344, y: 164 }, d: { x: -142, y: 0 } },
  fwd: {
    start: { x: 104, y: 239 },
    w1: { x: 0, y: 139 },
    w2: { x: 752, y: 139 },
    w3: { x: 752, y: 107 },
  },
  rev: {
    start: { x: 856, y: 346 },
    w1: { x: 0, y: 32 },
    w2: { x: -752, y: 32 },
    w3: { x: -752, y: -107 },
  },
  bypass: "104,239 104,378 856,378 856,346",
  stacked: false,
};

const TALL: Layout = {
  id: "tall",
  W: 384,
  H: 884,
  device: { x: 40, y: 16, w: 280, h: 100 },
  vault: { x: 24, y: 200, w: 312, h: 336 },
  chain: { x: 40, y: 612, w: 280, h: 256 },
  rowsX: 40,
  rowsY: 254,
  rowW: 280,
  rowH: 44,
  rowGap: 10,
  gaugeX: 136,
  gaugeW: 160,
  slots: [712, 772, 832],
  signer: { x: 180, y: 488 },
  title: { x: 180, y: 232 },
  inLine: [180, 116, 180, 200],
  outLine: [180, 536, 180, 612],
  req: { start: { x: 180, y: 124 }, d: { x: 0, y: 74 } },
  seal: { start: { x: 180, y: 488 }, d: { x: 0, y: 116 } },
  note: { start: { x: 180, y: 604 }, d: { x: 0, y: -116 } },
  report: { start: { x: 180, y: 208 }, d: { x: 0, y: -84 } },
  fwd: {
    start: { x: 320, y: 66 },
    w1: { x: 52, y: 0 },
    w2: { x: 52, y: 574 },
    w3: { x: 0, y: 574 },
  },
  rev: {
    start: { x: 320, y: 640 },
    w1: { x: 52, y: 0 },
    w2: { x: 52, y: -574 },
    w3: { x: 0, y: -574 },
  },
  bypass: "320,66 372,66 372,640 320,640",
  stacked: true,
};

type Row = {
  k: string;
  a: string;
  /** value after the enclave updates it */
  b?: string;
  swap?: 30 | 56;
  glow?: 28 | 54;
  /** the one row a compliance reveal opens */
  unlock?: boolean;
};

type Cfg = {
  id: SceneId;
  tab: string;
  actor: { label: string; sub: string; icon: "phone" | "coins" | "key" };
  /** is the actor invisible to an outsider? */
  hideActor: boolean;
  rows: [Row, Row, Row];
  gauge: "static" | "borrow" | "check" | "drop";
  req: boolean;
  cyanReq?: boolean;
  coin?: "fwd1" | "rev3" | "pay3";
  note?: boolean;
  seal?: 2 | 3;
  report?: boolean;
  sealedAll?: boolean;
  slot0?: { k: string; v: string; on: 28 | 60 | 80 };
  slot0Idle?: string;
  root?: 54 | 80;
  attest?: 54 | 80;
  caption: { you: string; observer: string };
};

const SCENES: Cfg[] = [
  {
    id: "deposit",
    tab: "Deposit",
    actor: { label: "Your wallet", sub: "sends USDC", icon: "phone" },
    hideActor: false,
    rows: [
      { k: "Supplied", a: "—", b: "500 USDC", swap: 56, glow: 54 },
      { k: "Collateral", a: "0.4 ETH" },
      { k: "Debt", a: "0 USDC" },
    ],
    gauge: "static",
    req: false,
    coin: "fwd1",
    note: true,
    seal: 3,
    slot0: { k: "transfer in", v: "+ 500 USDC", on: 28 },
    root: 80,
    attest: 80,
    caption: {
      you: "Your funds enter custody. The enclave then credits your encrypted account.",
      observer: "The transfer into custody is visible on-chain. Your account balance is not.",
    },
  },
  {
    id: "borrow",
    tab: "Borrow",
    actor: { label: "Your device", sub: "encrypts a request", icon: "phone" },
    hideActor: true,
    rows: [
      { k: "Supplied", a: "500 USDC" },
      { k: "Collateral", a: "0.4 ETH" },
      { k: "Debt", a: "0 USDC", b: "200 USDC", swap: 30, glow: 28 },
    ],
    gauge: "borrow",
    req: true,
    seal: 3,
    slot0: { k: "request", v: "#4821 processed", on: 80 },
    root: 80,
    attest: 80,
    caption: {
      you: "The enclave checks your health, then updates your position.",
      observer: "Only that a request was processed and the state root changed.",
    },
  },
  {
    id: "withdraw",
    tab: "Withdraw",
    actor: { label: "Your device", sub: "encrypts a request", icon: "phone" },
    hideActor: false,
    rows: [
      { k: "Supplied", a: "500 USDC", b: "300 USDC", swap: 30, glow: 28 },
      { k: "Collateral", a: "0.4 ETH" },
      { k: "Debt", a: "200 USDC" },
    ],
    gauge: "check",
    req: true,
    seal: 2,
    coin: "rev3",
    slot0: { k: "transfer out", v: "− 200 USDC", on: 60 },
    root: 54,
    attest: 54,
    caption: {
      you: "The enclave re-checks your health, then releases funds to your wallet.",
      observer: "The transfer out is visible. What remains in your account is not.",
    },
  },
  {
    id: "liquidation",
    tab: "Liquidation",
    actor: { label: "Liquidator", sub: "pre-funded USDC", icon: "coins" },
    hideActor: false,
    rows: [
      { k: "Supplied", a: "500 USDC" },
      { k: "Collateral", a: "0.4 ETH", b: "0.24 ETH", swap: 30, glow: 28 },
      { k: "Debt", a: "200 USDC", b: "100 USDC", swap: 30, glow: 28 },
    ],
    gauge: "drop",
    req: true,
    seal: 2,
    coin: "pay3",
    slot0: { k: "payment in", v: "+ 100 USDC", on: 80 },
    root: 54,
    attest: 54,
    caption: {
      you: "As the liquidator, you pay from pre-funded USDC. Up to half the debt can close.",
      observer: "The payment is public, so the debt size can be estimated. The borrower is never named.",
    },
  },
  {
    id: "reveal",
    tab: "Compliance reveal",
    actor: { label: "Authority", sub: "allowlisted, expiring", icon: "key" },
    hideActor: true,
    rows: [
      { k: "Supplied", a: "500 USDC" },
      { k: "Collateral", a: "0.4 ETH" },
      { k: "Debt", a: "200 USDC", unlock: true, glow: 28 },
    ],
    gauge: "static",
    req: true,
    cyanReq: true,
    report: true,
    sealedAll: true,
    slot0Idle: "no entry",
    caption: {
      you: "As the authority, you receive a read-only report on one account. Every other account stays sealed.",
      observer: "Nothing is published on-chain. The reveal leaves no trace here.",
    },
  },
];

const ALT: Record<SceneId, string> = {
  deposit:
    "Animation. A coin travels from your wallet to the Base chain, where the transfer into custody is visible. The enclave is notified, credits your encrypted account, signs the result, and the chain records a new state root.",
  borrow:
    "Animation. An encrypted request reaches the Vela enclave. Inside, your position updates and your health gauge settles in the safe zone. The enclave signs the result. The chain shows only that a request was processed and the state root changed.",
  withdraw:
    "Animation. An encrypted request reaches the enclave, which re-checks your health, signs the result, and the custody contract pays funds out to your wallet. The transfer out is visible on-chain.",
  liquidation:
    "Animation. The health gauge falls below the liquidation line. A pre-funded liquidator's request reaches the enclave, which closes up to half the debt. The liquidator's payment is visible on-chain.",
  reveal:
    "Animation. An allowlisted authority asks for one account. The enclave opens only that account's row and returns a read-only report. Nothing appears on-chain.",
};

function Icon({ kind }: { kind: "phone" | "coins" | "key" }) {
  if (kind === "phone")
    return (
      <>
        <rect x="-15" y="-26" width="30" height="52" rx="6" className="bd-icon" />
        <path d="M-4 -4 v-3 a4 4 0 0 1 8 0 v3 M-6 -4 h12 v10 h-12 z" className="bd-icon" />
      </>
    );
  if (kind === "coins")
    return (
      <>
        <circle cx="-7" cy="3" r="14" className="bd-icon" />
        <circle cx="9" cy="-6" r="14" className="bd-icon" />
        <path d="M9 -12 v12 M5 -9 h6 a3 3 0 0 1 0 6 h-6" className="bd-icon" />
      </>
    );
  return (
    <>
      <circle cx="-9" cy="0" r="10" className="bd-icon" />
      <path d="M1 0 h22 M16 0 v9 M23 0 v6" className="bd-icon" />
    </>
  );
}

const px = (n: number) => `${n}px`;

function Scene({ cfg, L }: { cfg: Cfg; L: Layout }) {
  const t = `${cfg.id}-${L.id}`;
  const tall = L.stacked;
  const cx = (r: Rect) => r.x + r.w / 2;
  const rowY = (i: number) => L.rowsY + i * (L.rowH + L.rowGap);
  const hasBypass = cfg.coin !== undefined;

  // health gauge: fractions of the bar. The liquidation line sits at 0.3.
  const frac = { g0: 0.55, g1: 0.55, g2: 0.55, gEnd: 0.55, gw: 0.5 };
  if (cfg.gauge === "borrow") Object.assign(frac, { g0: 0.92, g1: 0.55, gEnd: 0.55 });
  if (cfg.gauge === "check") Object.assign(frac, { g0: 0.55, g1: 0.55, gw: 0.46 });
  if (cfg.gauge === "drop") Object.assign(frac, { g0: 0.55, g1: 0.55, g2: 0.16, gEnd: 0.16 });
  const gv = (f: number) => px(f * L.gaugeW);
  const gaugeVars = {
    ["--g0" as string]: gv(frac.g0),
    ["--g1" as string]: gv(frac.g1),
    ["--g2" as string]: gv(frac.g2),
    ["--gw" as string]: gv(frac.gw),
    ["--gEnd" as string]: gv(frac.gEnd),
  };
  const hy = rowY(3) + L.rowH / 2;

  const route = (r: Route) => ({
    ["--w1x" as string]: px(r.w1.x),
    ["--w1y" as string]: px(r.w1.y),
    ["--w2x" as string]: px(r.w2.x),
    ["--w2y" as string]: px(r.w2.y),
    ["--w3x" as string]: px(r.w3.x),
    ["--w3y" as string]: px(r.w3.y),
  });
  const delta = (d: Pt) => ({ ["--dx" as string]: px(d.x), ["--dy" as string]: px(d.y) });

  const coin = (r: Route, win: "1" | "3") => (
    <g transform={`translate(${r.start.x} ${r.start.y})`}>
      <g className={`ls-mover ls-route-${win} ls-coin`} style={route(r)}>
        <circle r="10" className="ls-coin-body" />
        <circle r="5.5" className="ls-coin-ring" />
      </g>
    </g>
  );

  return (
    <svg
      className={`bd-svg ls-svg bd-${L.id}`}
      viewBox={`0 0 ${L.W} ${L.H}`}
      role="img"
      aria-label={ALT[cfg.id]}
      focusable="false"
      data-hide-actor={cfg.hideActor ? "1" : "0"}
    >
      <defs>
        <linearGradient id={`ls-grad-${t}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#a3e635" />
        </linearGradient>
        <pattern id={`ls-hatch-${t}`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill="#0a0e0c" />
          <rect width="2" height="6" fill="rgba(255,255,255,0.10)" />
        </pattern>
        <filter id={`ls-glow-${t}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ---- actor ---- */}
      <g className="bd-device ls-actor">
        <rect className="bd-node" x={L.device.x} y={L.device.y} width={L.device.w} height={L.device.h} rx="16" />
        <g transform={`translate(${tall ? L.device.x + 56 : cx(L.device)} ${tall ? L.device.y + 50 : L.device.y + 58})`}>
          <Icon kind={cfg.actor.icon} />
        </g>
        <text
          className="bd-label"
          x={tall ? L.device.x + 100 : cx(L.device)}
          y={tall ? L.device.y + 44 : L.device.y + 112}
          textAnchor={tall ? "start" : "middle"}
        >
          {cfg.actor.label}
        </text>
        <text
          className="bd-sub"
          x={tall ? L.device.x + 100 : cx(L.device)}
          y={tall ? L.device.y + 64 : L.device.y + 132}
          textAnchor={tall ? "start" : "middle"}
        >
          {cfg.actor.sub}
        </text>
      </g>

      {/* ---- connectors ---- */}
      {cfg.req && (
        <line className="bd-line ls-req-line" x1={L.inLine[0]} y1={L.inLine[1]} x2={L.inLine[2]} y2={L.inLine[3]} />
      )}
      <line className="bd-line" x1={L.outLine[0]} y1={L.outLine[1]} x2={L.outLine[2]} y2={L.outLine[3]} />
      {hasBypass && <polyline className="bd-line" points={L.bypass} fill="none" />}

      {/* ---- enclave ---- */}
      <g className={`bd-vault-g${cfg.sealedAll ? " ls-sealed" : ""}`}>
        <rect className="bd-vault" x={L.vault.x} y={L.vault.y} width={L.vault.w} height={L.vault.h} rx="22" />
        <text className="bd-label" x={L.title.x} y={L.title.y} textAnchor="middle">
          Vela enclave
        </text>
        <text className="bd-sub" x={L.title.x} y={L.title.y + 18} textAnchor="middle">
          AWS Nitro
        </text>

        {cfg.rows.map((r, i) => {
          const y = rowY(i);
          const mid = y + L.rowH / 2;
          return (
            <g key={r.k} className={`bd-row${r.unlock ? " ls-unlock-row" : ""}`}>
              <rect className="bd-row-bg" x={L.rowsX} y={y} width={L.rowW} height={L.rowH} rx="10" />
              {r.glow && (
                <rect
                  className={`bd-row-glow ls-glow-${r.glow}${r.unlock ? " ls-glow-cyan" : ""}`}
                  x={L.rowsX}
                  y={y}
                  width={L.rowW}
                  height={L.rowH}
                  rx="10"
                />
              )}
              <text className="bd-key" x={L.rowsX + 14} y={mid + 4}>
                {r.k}
              </text>
              {r.b && r.swap ? (
                <>
                  <text className={`bd-val ls-v-a ls-swap-a-${r.swap}`} x={L.rowsX + L.rowW - 14} y={mid + 5} textAnchor="end">
                    {r.a}
                  </text>
                  <text className={`bd-val ls-v-b ls-swap-b-${r.swap}`} x={L.rowsX + L.rowW - 14} y={mid + 5} textAnchor="end">
                    {r.b}
                  </text>
                </>
              ) : (
                <text className="bd-val" x={L.rowsX + L.rowW - 14} y={mid + 5} textAnchor="end">
                  {r.a}
                </text>
              )}
              <rect
                className={`bd-redact ls-redact${r.unlock ? " ls-unlock" : ""}`}
                x={L.rowsX}
                y={y}
                width={L.rowW}
                height={L.rowH}
                rx="10"
                fill={`url(#ls-hatch-${t})`}
              />
            </g>
          );
        })}

        {/* health: a gauge, not a number */}
        <g className="bd-row">
          <rect className="bd-row-bg" x={L.rowsX} y={rowY(3)} width={L.rowW} height={L.rowH} rx="10" />
          <text className="bd-key" x={L.rowsX + 14} y={hy + 4}>
            Health
          </text>
          <g style={gaugeVars}>
            <rect className="ls-track" x={L.gaugeX} y={hy - 3} width={L.gaugeW} height="6" rx="3" />
            <rect className="ls-track-risk" x={L.gaugeX} y={hy - 3} width={L.gaugeW * 0.3} height="6" rx="3" />
            <line className="ls-threshold" x1={L.gaugeX + L.gaugeW * 0.3} x2={L.gaugeX + L.gaugeW * 0.3} y1={hy - 9} y2={hy + 9} />
            <g transform={`translate(${L.gaugeX} ${hy})`}>
              <circle className={`ls-marker ls-marker-${cfg.gauge}`} r="6" />
            </g>
          </g>
          <rect
            className="bd-redact ls-redact"
            x={L.rowsX}
            y={rowY(3)}
            width={L.rowW}
            height={L.rowH}
            rx="10"
            fill={`url(#ls-hatch-${t})`}
          />
        </g>

        {cfg.id !== "reveal" && (
          <g className="bd-signer ls-signer" transform={`translate(${L.signer.x} ${L.signer.y})`}>
            <circle r="15" className="bd-signer-ring" />
            <text className="bd-sub" y="34" textAnchor="middle">
              signs result
            </text>
          </g>
        )}
      </g>

      {/* ---- chain ---- */}
      <g className="bd-chain-g">
        <rect className="bd-node" x={L.chain.x} y={L.chain.y} width={L.chain.w} height={L.chain.h} rx="16" />
        <text className="bd-label" x={tall ? L.chain.x + 20 : cx(L.chain)} y={L.chain.y + 32} textAnchor={tall ? "start" : "middle"}>
          Base chain
        </text>
        <text className="bd-sub" x={tall ? L.chain.x + 20 : cx(L.chain)} y={L.chain.y + 50} textAnchor={tall ? "start" : "middle"}>
          public
        </text>

        {L.slots.map((y) => (
          <rect key={y} className="bd-slot" x={L.chain.x + 8} y={y - 28} width={L.chain.w - 16} height={50} rx="9" />
        ))}

        {cfg.slot0 && (
          <g className={`ls-on ls-on-${cfg.slot0.on}`}>
            <text className="bd-key" x={L.chain.x + 16} y={L.slots[0] - 8}>
              {cfg.slot0.k}
            </text>
            <text className="bd-pub" x={L.chain.x + 16} y={L.slots[0] + 12}>
              {cfg.slot0.v}
            </text>
          </g>
        )}
        {cfg.slot0Idle && (
          <text className="bd-sub ls-idle" x={L.chain.x + 16} y={L.slots[0] + 4}>
            {cfg.slot0Idle}
          </text>
        )}

        <g>
          <text className="bd-key" x={L.chain.x + 16} y={L.slots[1] - 8}>
            state root
          </text>
          {cfg.root ? (
            <>
              <text className={`bd-pub ls-hash-a-${cfg.root}`} x={L.chain.x + 16} y={L.slots[1] + 12}>
                0x4f…a1
              </text>
              <text className={`bd-pub ls-hash-b-${cfg.root}`} x={L.chain.x + 16} y={L.slots[1] + 12}>
                0x9c…3e
              </text>
            </>
          ) : (
            <text className="bd-pub" x={L.chain.x + 16} y={L.slots[1] + 12}>
              0x4f…a1
            </text>
          )}
        </g>

        {cfg.attest && (
          <g className={`ls-on ls-on-${cfg.attest}`}>
            <text className="bd-key" x={L.chain.x + 16} y={L.slots[2] - 8}>
              attestation
            </text>
            <text className="bd-pub bd-ok" x={L.chain.x + 16} y={L.slots[2] + 12}>
              ✓ verified
            </text>
          </g>
        )}
      </g>

      {/* ---- things in motion ---- */}
      {cfg.req &&
        [0, 1, 2].map((n) => (
          <g key={n} className="ls-req-wrap" transform={`translate(${L.req.start.x} ${L.req.start.y})`}>
            <g
              className={`ls-mover ls-fly-1 ls-req ls-req-${n}${cfg.cyanReq ? " ls-cyan" : ""}`}
              style={delta(L.req.d)}
              filter={`url(#ls-glow-${t})`}
            >
              <rect x="-14" y="-8" width="28" height="16" rx="8" className="bd-packet-body" />
              <path d="M-3 0.5 v-2 a3 3 0 0 1 6 0 v2 M-4.5 0.5 h9 v5 h-9 z" className="bd-packet-lock" />
            </g>
          </g>
        ))}

      {cfg.coin === "fwd1" && coin(L.fwd, "1")}
      {cfg.coin === "pay3" && coin(L.fwd, "3")}
      {cfg.coin === "rev3" && coin(L.rev, "3")}

      {cfg.note && (
        <g transform={`translate(${L.note.start.x} ${L.note.start.y})`}>
          <g className="ls-mover ls-fly-2 ls-note" style={delta(L.note.d)}>
            <rect x="-12" y="-7" width="24" height="14" rx="4" className="ls-note-body" />
            <path d="M-6 -2 h12 M-6 2 h8" className="ls-note-lines" />
          </g>
        </g>
      )}

      {cfg.seal && (
        <g transform={`translate(${L.seal.start.x} ${L.seal.start.y})`}>
          <g className={`ls-mover ls-seal ls-fly-${cfg.seal}`} style={delta(L.seal.d)} filter={`url(#ls-glow-${t})`}>
            <circle r="13" fill={`url(#ls-grad-${t})`} />
            <path d="M-5 0.5 l3.6 3.8 l7-8" className="bd-seal-check" />
          </g>
        </g>
      )}

      {cfg.report && (
        <g className="ls-private-wrap" transform={`translate(${L.report.start.x} ${L.report.start.y})`}>
          <g className="ls-mover ls-fly-2 ls-report" style={delta(L.report.d)}>
            <rect x="-15" y="-11" width="30" height="22" rx="4" className="ls-report-body" />
            <path d="M-9 -4 h18 M-9 0 h18 M-9 4 h11" className="ls-report-lines" />
          </g>
        </g>
      )}
    </svg>
  );
}

export function LoanScenes({ title }: { title: string }) {
  const [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState(0);
  const [lens, setLens] = useState<Lens>("you");
  const [paused, setPaused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => setEnhanced(true), []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([en]) => setPaused(!en.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % SCENES.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + SCENES.length) % SCENES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = SCENES.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div
      ref={rootRef}
      className={`bd ls-root${enhanced ? " is-enhanced" : ""} bd-lens-${lens}${paused ? " is-paused" : ""}`}
    >
      <div className="bd-bar reveal">
        <h2 className="bd-title">{title}</h2>
        <div className="bd-switch" role="radiogroup" aria-label="Point of view">
          {(["you", "observer"] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={lens === v}
              className="bd-switch-btn"
              onClick={() => setLens(v)}
            >
              {v === "you" ? "You" : "Observer"}
            </button>
          ))}
        </div>
      </div>

      <div className="ls-content reveal">
        <div className="ex-tabs ls-tabs" role="tablist" aria-label="Steps in the life of a loan">
          {SCENES.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              type="button"
              id={`ls-tab-${s.id}`}
              aria-selected={active === i}
              aria-controls={`ls-panel-${s.id}`}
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

        {SCENES.map((s, i) => (
          <article
            key={s.id}
            id={`ls-panel-${s.id}`}
            role={enhanced ? "tabpanel" : undefined}
            aria-labelledby={enhanced ? `ls-tab-${s.id}` : undefined}
            hidden={enhanced && active !== i}
            className={`ls-panel ls-scene-${s.id}`}
          >
            <h3 className="ls-heading">
              <span className="ex-title-n">{i + 1}</span>
              {s.tab}
            </h3>
            <div className="bd-canvas">
              <Scene cfg={s} L={WIDE} />
              <Scene cfg={s} L={TALL} />
            </div>
            <div className="bd-foot">
              <p className="bd-caption" aria-live={enhanced && active === i ? "polite" : undefined}>
                {lens === "you" ? s.caption.you : s.caption.observer}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
