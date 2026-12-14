"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const STEP_MS = 4200;

/* ---------- isometric projection ----------
   a runs up and to the right (the direction of the flow), b runs down and to
   the right (depth), z is height. One unit is S pixels along each axis. */

type V3 = [number, number, number];
const S = 26;
const KX = 0.866 * S;
const KY = 0.5 * S;
const OX = 22;
const OY = 300;
const VB_W = 600;
/* Cropped to the drawing itself: the cast never reaches the top or bottom of
   the projection, and the empty band only shrinks the figure. */
const VB_Y = 12;
const VB_H = 364;
const BOARD_A = 17.5;
const BOARD_B = 7;

const r1 = (n: number) => Math.round(n * 10) / 10;
function P(a: number, b: number, z = 0): [number, number] {
  return [OX + (a + b) * KX, OY + (b - a) * KY - z * S];
}
function pts(...v: V3[]) {
  return v
    .map(([a, b, z]) => {
      const [x, y] = P(a, b, z);
      return `${r1(x)},${r1(y)}`;
    })
    .join(" ");
}

/* ---------- drawing primitives ---------- */

function Board() {
  const t = 0.32;
  const lines: ReactNode[] = [];
  for (let i = 1; i < BOARD_A; i++) {
    const [x1, y1] = P(i, 0);
    const [x2, y2] = P(i, BOARD_B);
    lines.push(<line key={`a${i}`} x1={r1(x1)} y1={r1(y1)} x2={r1(x2)} y2={r1(y2)} />);
  }
  for (let j = 1; j < BOARD_B; j++) {
    const [x1, y1] = P(0, j);
    const [x2, y2] = P(BOARD_A, j);
    lines.push(<line key={`b${j}`} x1={r1(x1)} y1={r1(y1)} x2={r1(x2)} y2={r1(y2)} />);
  }
  return (
    <g className="pf-board">
      <polygon className="pf-face-l" points={pts([0, 0, 0], [0, BOARD_B, 0], [0, BOARD_B, -t], [0, 0, -t])} />
      <polygon
        className="pf-face-f"
        points={pts([0, BOARD_B, 0], [BOARD_A, BOARD_B, 0], [BOARD_A, BOARD_B, -t], [0, BOARD_B, -t])}
      />
      <polygon className="pf-face-top" points={pts([0, 0, 0], [BOARD_A, 0, 0], [BOARD_A, BOARD_B, 0], [0, BOARD_B, 0])} />
      <g className="pf-grid">{lines}</g>
    </g>
  );
}

function Box({ a, b, wa, wb, h, z = 0 }: { a: number; b: number; wa: number; wb: number; h: number; z?: number }) {
  if (h <= 0) return null;
  return (
    <g>
      <polygon className="pf-face-l" points={pts([a, b, z], [a, b + wb, z], [a, b + wb, z + h], [a, b, z + h])} />
      <polygon
        className="pf-face-f"
        points={pts([a, b + wb, z], [a + wa, b + wb, z], [a + wa, b + wb, z + h], [a, b + wb, z + h])}
      />
      <polygon
        className="pf-face-top"
        points={pts([a, b, z + h], [a + wa, b, z + h], [a + wa, b + wb, z + h], [a, b + wb, z + h])}
      />
    </g>
  );
}

function Stack({ a, b, r, h, z = 0, rings = 0 }: { a: number; b: number; r: number; h: number; z?: number; rings?: number }) {
  const [cx, y0] = P(a, b, z);
  const [, y1] = P(a, b, z + h);
  const rx = 1.2247 * r * S;
  const ry = 0.7071 * r * S;
  const body = `M${r1(cx - rx)} ${r1(y1)} L${r1(cx - rx)} ${r1(y0)} A${r1(rx)} ${r1(ry)} 0 0 0 ${r1(cx + rx)} ${r1(y0)} L${r1(cx + rx)} ${r1(y1)} Z`;
  const ringPaths = Array.from({ length: rings }, (_, k) => {
    const y = y0 - ((y0 - y1) * (k + 1)) / (rings + 1);
    return `M${r1(cx - rx)} ${r1(y)} A${r1(rx)} ${r1(ry)} 0 0 0 ${r1(cx + rx)} ${r1(y)}`;
  });
  return (
    <g>
      <path className="pf-face-f" d={body} />
      {ringPaths.map((d) => (
        <path key={d} className="pf-ring" d={d} />
      ))}
      <ellipse className="pf-face-top" cx={r1(cx)} cy={r1(y1)} rx={r1(rx)} ry={r1(ry)} />
    </g>
  );
}

function Label({ at, children, dy = 0, className = "" }: { at: V3; children: ReactNode; dy?: number; className?: string }) {
  const [x, y] = P(...at);
  return (
    <text className={`pf-label ${className}`} x={r1(x)} y={r1(y + dy)} textAnchor="middle">
      {children}
    </text>
  );
}

function Part({ on, tone, children }: { on: boolean; tone?: "in" | "cy" | "warn"; children: ReactNode }) {
  return <g className={`pf-part${on ? " is-on" : ""}${tone ? ` pf-${tone}` : ""}`}>{children}</g>;
}

/* the enclave: a dashed cage, drawn in two passes so its contents sit inside it */
const CAGE = { a0: 8.8, a1: 14.3, b0: 0.9, b1: 6.1, h: 3 };

function CageBack() {
  const { a0, a1, b0, b1, h } = CAGE;
  return (
    <g className="pf-cage">
      <polygon className="pf-cage-floor" points={pts([a0, b0, 0], [a1, b0, 0], [a1, b1, 0], [a0, b1, 0])} />
      <polyline className="pf-cage-edge pf-cage-back" points={pts([a0, b0, h], [a1, b0, h], [a1, b1, h])} />
      <polyline className="pf-cage-edge pf-cage-back" points={pts([a1, b0, 0], [a1, b0, h])} />
    </g>
  );
}

function CageFront() {
  const { a0, a1, b0, b1, h } = CAGE;
  return (
    <g className="pf-cage">
      <polygon className="pf-cage-glass" points={pts([a0, b1, 0], [a1, b1, 0], [a1, b1, h], [a0, b1, h])} />
      <polyline className="pf-cage-edge" points={pts([a0, b0, 0], [a0, b0, h], [a0, b1, h], [a1, b1, h], [a1, b1, 0])} />
      <polyline className="pf-cage-edge" points={pts([a0, b1, 0], [a0, b1, h])} />
      <Label at={[(a0 + a1) / 2, b1 + 1.15, 0]} dy={22} className="pf-cage-label">
        VELA ENCLAVE · AWS NITRO
      </Label>
    </g>
  );
}

/* status markers floating over the public side and the enclave */
function Eye({ on, none = false }: { on: boolean; none?: boolean }) {
  const [x, y] = P(6.2, 3.8, 1.6);
  return (
    <g className={`pf-mark pf-eye${on ? " is-on" : ""}`} transform={`translate(${r1(x)} ${r1(y - 44)})`}>
      <path d="M-11 0 Q0 -9 11 0 Q0 9 -11 0 Z" />
      <circle r="2.8" />
      {none && <line x1="-10" y1="8" x2="10" y2="-8" />}
      <text y="22" textAnchor="middle">
        {none ? "NOTHING PUBLISHED" : "PUBLIC"}
      </text>
    </g>
  );
}

function Lock({ on }: { on: boolean }) {
  const [x, y] = P((CAGE.a0 + CAGE.a1) / 2, CAGE.b0, CAGE.h);
  return (
    <g className={`pf-mark pf-lock${on ? " is-on" : ""}`} transform={`translate(${r1(x)} ${r1(y - 34)})`}>
      <rect x="-7" y="-3" width="14" height="11" rx="2" />
      <path d="M-4 -3 v-3 a4 4 0 0 1 8 0 v3" />
      <text y="24" textAnchor="middle">
        PRIVATE
      </text>
    </g>
  );
}

/* the left side, shared by three figures */
function Wallet({ on, label = "YOUR WALLET", masked = false }: { on: boolean; label?: string; masked?: boolean }) {
  return (
    <Part on={on}>
      <Box a={1} b={2.9} wa={1.8} wb={1.6} h={1.1} />
      <polyline className="pf-detail" points={pts([1.35, 4.5, 0.55], [2.45, 4.5, 0.55])} />
      {masked && <Label at={[1.9, 3.7, 1.1]} dy={5} className="pf-q">?</Label>}
      <Label at={[1.9, 5.5, 0]} dy={14}>
        {label}
      </Label>
    </Part>
  );
}

function Custody({ on, label = "CUSTODY · BASE" }: { on: boolean; label?: string }) {
  return (
    <Part on={on}>
      <Box a={4.9} b={2.5} wa={2.6} wb={2.6} h={0.35} />
      <Stack a={6.2} b={3.8} r={0.95} z={0.35} h={1.25} rings={3} />
      <Label at={[6.2, 5.1, 0]} dy={16}>
        {label}
      </Label>
    </Part>
  );
}

function Oracle({ on, b = 1.6 }: { on: boolean; b?: number }) {
  return (
    <Part on={on}>
      <Box a={15.4} b={b} wa={0.9} wb={0.9} h={2.1} />
      <Stack a={15.85} b={b + 0.45} r={0.32} z={2.1} h={0.32} />
      <Label at={[15.85, b + 1.6, 0]} dy={4}>
        DIA ORACLE
      </Label>
    </Part>
  );
}

/* ---------- things in motion ---------- */

type MoverKind = "coin" | "coinFlat" | "collateral" | "packet" | "request" | "price" | "report" | "badge";

const SHAPES: Record<MoverKind, ReactNode> = {
  coin: (
    <>
      <ellipse cy="3.5" rx="10" ry="5.5" className="pf-coin-edge" />
      <ellipse rx="10" ry="5.5" className="pf-coin-top" />
    </>
  ),
  coinFlat: (
    <>
      <circle r="10" className="pf-coin-top" />
      <circle r="4.6" className="pf-coin-ring" />
    </>
  ),
  collateral: (
    <>
      <ellipse cy="3.5" rx="10" ry="5.5" className="pf-coin-edge" />
      <ellipse rx="10" ry="5.5" className="pf-coin-top" />
    </>
  ),
  packet: (
    <>
      <rect x="-13" y="-8" width="26" height="16" rx="7" className="pf-pk-body" />
      <path d="M-3 0.5 v-2 a3 3 0 0 1 6 0 v2 M-4.5 0.5 h9 v5 h-9 z" className="pf-pk-lock" />
    </>
  ),
  request: (
    <>
      <rect x="-13" y="-8" width="26" height="16" rx="7" className="pf-pk-body" />
      <path d="M-3 0.5 v-2 a3 3 0 0 1 6 0 v2 M-4.5 0.5 h9 v5 h-9 z" className="pf-pk-lock" />
    </>
  ),
  price: (
    <>
      <rect x="-15" y="-9" width="30" height="18" rx="4" className="pf-tag" />
      <text y="4" textAnchor="middle" className="pf-tag-t">
        $
      </text>
    </>
  ),
  report: (
    <>
      <rect x="-9" y="-12" width="18" height="24" rx="2" className="pf-doc" />
      <path d="M-5 -6 h10 M-5 -2 h10 M-5 2 h7" className="pf-doc-l" />
    </>
  ),
  badge: (
    <>
      <circle r="9" className="pf-badge" />
      <path d="M-4 0.5 l2.8 3 l5.4 -6" className="pf-badge-c" />
    </>
  ),
};

type MoveProps = { kind: MoverKind; phase?: "full" | "a" | "b"; delay?: number };

/** Travels a two- or three-point path once per step. `phase` puts it in the first or second half. */
function MoverPts({ s, kind, phase = "full", delay = 0 }: { s: Array<[number, number]> } & MoveProps) {
  const p0 = s[0];
  const p2 = s[s.length - 1];
  const p1 = s.length > 2 ? s[1] : [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2];
  const style = {
    "--x0": `${r1(p0[0])}px`,
    "--y0": `${r1(p0[1])}px`,
    "--x1": `${r1(p1[0])}px`,
    "--y1": `${r1(p1[1])}px`,
    "--x2": `${r1(p2[0])}px`,
    "--y2": `${r1(p2[1])}px`,
    animationDelay: delay ? `${delay}ms` : undefined,
  } as CSSProperties;
  return (
    <g className={`pf-mover pf-ph-${phase} pf-m-${kind}`} style={style}>
      {SHAPES[kind]}
    </g>
  );
}

function Mover({ path, ...rest }: { path: V3[] } & MoveProps) {
  return <MoverPts s={path.map((p) => P(...p))} {...rest} />;
}

function Mover2({ path, ...rest }: { path: Array<[number, number]> } & MoveProps) {
  return <MoverPts s={path} {...rest} />;
}

function Hud({
  on,
  title,
  fill,
  tick,
  tickFrom,
  warn,
  status,
  leader,
}: {
  on: boolean;
  title: string;
  fill: number;
  tick: number;
  tickFrom?: number;
  warn: boolean;
  status: string;
  leader: V3;
}) {
  const x = 24;
  const y = 22;
  const w = 206;
  const h = 84;
  const bx = x + 14;
  const bw = w - 28;
  const by = y + 40;
  const [lx, ly] = P(...leader);
  const tickStyle = {
    transform: `translateX(${r1(tick * bw)}px)`,
    "--tx0": `${r1((tickFrom ?? tick) * bw)}px`,
    "--tx1": `${r1(tick * bw)}px`,
  } as CSSProperties;
  return (
    <g className={`pf-hud pf-part${on ? " is-on" : ""}${warn ? " is-warn" : ""}`}>
      <polyline className="pf-leader" points={`${x + w},${y + h / 2} ${r1(lx)},${y + h / 2} ${r1(lx)},${r1(ly)}`} />
      <circle className="pf-leader-dot" cx={r1(lx)} cy={r1(ly)} r="2.5" />
      <rect className="pf-hud-card" x={x} y={y} width={w} height={h} rx="8" />
      <text className="pf-hud-k" x={bx} y={y + 22}>
        {title}
      </text>
      <rect className="pf-hud-track" x={bx} y={by} width={bw} height="6" rx="3" />
      <rect className="pf-hud-fill" x={bx} y={by} width={bw} height="6" rx="3" style={{ transform: `scaleX(${fill})` }} />
      <g className={`pf-hud-tickg${tickFrom !== undefined ? " is-drop" : ""}`} style={tickStyle}>
        <line className="pf-hud-tick" x1={bx} x2={bx} y1={by - 5} y2={by + 11} />
      </g>
      <text className="pf-hud-s" x={bx} y={by + 28}>
        {status}
      </text>
    </g>
  );
}

/* ---------- flat toolkit ----------
   The redrawn figures are front elevations. They keep the ink of the isometric
   ones (hairlines on the night, lime for anything sealed inside the enclave,
   white for what the chain shows) but each flow gets the composition it needs
   rather than one shared board. */

function FLabel({ x, y, children, className = "" }: { x: number; y: number; children: ReactNode; className?: string }) {
  return (
    <text className={`pf-flabel ${className}`} x={x} y={y} textAnchor="middle">
      {children}
    </text>
  );
}

/** A dashed room: the enclave, sealed, with everything private drawn inside it. */
function FRoom({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) {
  return (
    <g className="pf-cage">
      <rect className="pf-cage-glass" x={x} y={y} width={w} height={h} rx="20" />
      <rect className="pf-cage-edge" x={x} y={y} width={w} height={h} rx="20" fill="none" />
      <g className="pf-seal" transform={`translate(${x + w / 2} ${y})`}>
        <circle className="pf-seal-disc" r="14" />
        <rect className="pf-seal-ink" x="-7" y="-2.5" width="14" height="11" rx="2.5" />
        <path className="pf-seal-ink" d="M-4 -2.5 v-3 a4 4 0 0 1 8 0 v3" />
      </g>
      <FLabel x={x + w / 2} y={y + 34} className="pf-cage-label">
        {label}
      </FLabel>
    </g>
  );
}

/** A billfold, not a box. */
function FWallet({ on, cx, cy, labelY, label = "YOUR WALLET" }: { on: boolean; cx: number; cy: number; labelY: number; label?: string }) {
  const w = 104;
  const h = 66;
  const x = cx - w / 2;
  const y = cy - h / 2;
  return (
    <Part on={on}>
      <rect className="pf-sheet" x={cx - 30} y={y - 15} width={60} height={22} rx="3" />
      <rect className="pf-solid" x={x} y={y} width={w} height={h} rx="12" />
      <path className="pf-detail" d={`M${x + 1} ${y + 24} h${w - 2}`} />
      <rect className="pf-solid" x={cx + 16} y={cy + 2} width={28} height={19} rx="7" />
      <circle className="pf-detail" cx={cx + 30} cy={cy + 11.5} r="3.6" />
      <FLabel x={cx} y={labelY}>
        {label}
      </FLabel>
    </Part>
  );
}

/** A vault door, for the custody contract that holds the public side of the money. */
function FVault({ on, cx, cy, labelY, label = "CUSTODY · BASE" }: { on: boolean; cx: number; cy: number; labelY: number; label?: string }) {
  const s = 96;
  const x = cx - s / 2;
  const y = cy - s / 2;
  return (
    <Part on={on}>
      <rect className="pf-solid" x={x} y={y} width={s} height={s} rx="13" />
      <rect className="pf-detail" x={x + 10} y={y + 10} width={s - 20} height={s - 20} rx="9" />
      <circle className="pf-detail" cx={cx} cy={cy} r="21" />
      <path className="pf-detail" d={`M${cx - 21} ${cy} h42 M${cx} ${cy - 21} v42`} />
      <circle className="pf-solid" cx={cx} cy={cy} r="7" />
      <path className="pf-detail" d={`M${x + 4} ${y + 19} h8 M${x + 4} ${y + s - 19} h8`} />
      <FLabel x={cx} y={labelY}>
        {label}
      </FLabel>
    </Part>
  );
}

/** The pool as a tank you can read the level of. The liquid is a tall body
    clipped to the glass and slid down, so the surface stays an ellipse. */
function FTank({
  on,
  cx,
  top,
  bottom,
  rx,
  ry,
  level,
  labelY,
  label,
}: {
  on: boolean;
  cx: number;
  top: number;
  bottom: number;
  rx: number;
  ry: number;
  level: number;
  labelY: number;
  label: string;
}) {
  const bodyH = bottom - top;
  const region = `M${cx - rx} ${top} L${cx - rx} ${bottom} A${rx} ${ry} 0 0 0 ${cx + rx} ${bottom} L${cx + rx} ${top} A${rx} ${ry} 0 0 1 ${cx - rx} ${top} Z`;
  return (
    <Part on={on} tone="in">
      <clipPath id="pf-tank-clip">
        <path d={region} />
      </clipPath>
      <g clipPath="url(#pf-tank-clip)">
        <g className="pf-liquid" style={{ transform: `translateY(${r1((1 - level) * bodyH)}px)` }}>
          <rect className="pf-liquid-body" x={cx - rx} y={top} width={rx * 2} height={bodyH + 60} />
          <ellipse className="pf-liquid-top" cx={cx} cy={top} rx={rx} ry={ry} />
        </g>
      </g>
      {[0.25, 0.5, 0.75].map((f) => (
        <path key={f} className="pf-detail" d={`M${cx - rx - 9} ${r1(bottom - bodyH * f)} h6`} />
      ))}
      <path className="pf-glass" d={`M${cx - rx} ${top} L${cx - rx} ${bottom} A${rx} ${ry} 0 0 0 ${cx + rx} ${bottom} L${cx + rx} ${top}`} />
      <ellipse className="pf-glass-top" cx={cx} cy={top} rx={rx} ry={ry} />
      <FLabel x={cx} y={labelY}>
        {label}
      </FLabel>
    </Part>
  );
}

/** A standing gauge, for a share of something that rises and falls. */
function FGauge({
  on,
  x,
  y,
  w,
  h,
  fill,
  labelY,
  label,
}: {
  on: boolean;
  x: number;
  y: number;
  w: number;
  h: number;
  fill: number;
  labelY: number;
  label: string;
}) {
  return (
    <Part on={on} tone="in">
      <rect className="pf-gauge-track" x={x} y={y} width={w} height={h} rx={w / 2} />
      <rect
        className="pf-gauge-fill"
        x={x}
        y={y}
        width={w}
        height={h}
        rx={w / 2}
        style={{ transform: `scaleY(${fill})`, opacity: fill > 0.01 ? 1 : 0 }}
      />
      <FLabel x={x + w / 2} y={labelY}>
        {label}
      </FLabel>
    </Part>
  );
}

function FPeople({ on, cx, ys, labelY, label }: { on: boolean; cx: number; ys: number[]; labelY: number; label: string }) {
  return (
    <Part on={on}>
      {ys.map((cy) => (
        <g key={cy}>
          <circle className="pf-solid" cx={cx} cy={cy - 11} r="8" />
          <path className="pf-solid" d={`M${cx - 14} ${cy + 14} a14 14 0 0 1 28 0 Z`} />
        </g>
      ))}
      <FLabel x={cx} y={labelY}>
        {label}
      </FLabel>
    </Part>
  );
}

/** The public ledger: a row of entries, one of which lights when this step
    publishes something. What the chain does not see stays off it. */
function FLedger({ x1, x2, y, active, caption }: { x1: number; x2: number; y: number; active: boolean; caption: string }) {
  const n = 7;
  return (
    <g className={`pf-ledger${active ? " is-on" : ""}`}>
      <line className="pf-ledger-line" x1={x1} y1={y} x2={x2} y2={y} />
      {Array.from({ length: n }, (_, i) => {
        const x = x1 + ((x2 - x1) * (i + 0.5)) / n;
        return (
          <rect
            key={i}
            className={`pf-ledger-block${active && i === n - 2 ? " is-lit" : ""}`}
            x={r1(x - 9)}
            y={y - 13}
            width="18"
            height="13"
            rx="2.5"
          />
        );
      })}
      <text className="pf-ledger-t" x={x1} y={y + 21}>
        BASE · PUBLIC LEDGER
      </text>
      <text className="pf-ledger-s" x={x1} y={y + 37}>
        {caption}
      </text>
    </g>
  );
}

/** The eye that marks the public side, mirroring the seal on the enclave. */
function FEye({ cx, cy, on, label = "PUBLIC" }: { cx: number; cy: number; on: boolean; label?: string }) {
  return (
    <g className={`pf-mark pf-eye${on ? " is-on" : ""}`} transform={`translate(${cx} ${cy})`}>
      <path d="M-13 0 Q0 -11 13 0 Q0 11 -13 0 Z" />
      <circle r="3.4" />
      <text y="26" textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function FLink({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return <line className="pf-link" x1={x1} y1={y} x2={x2} y2={y} />;
}
/* ---------- the four figures ---------- */

const WALLET_TOP: V3 = [1.9, 3.7, 1.4];
const CUSTODY_TOP: V3 = [6.2, 3.8, 1.9];

const ISO_VB = `0 ${VB_Y} ${VB_W} ${VB_H}`;
const FLAT_VB = "0 0 600 460";

/* Supply, "the tank": your money crosses from the public side on the left into
   the sealed room on the right, where the pool has a level you can read. */
function SupplyScene({ step }: { step: number }) {
  const level = [0.42, 0.55, 0.8, 0.62][step];
  const shares = [0, 0.45, 0.66, 0.2][step];
  const published = step === 0 || step === 3;
  const caption = ["DEPOSIT PUBLISHED", "NOTHING PUBLISHED", "NOTHING PUBLISHED", "WITHDRAWAL PUBLISHED"][step];
  const base = 362;
  return (
    <>
      <FRoom x={258} y={44} w={252} h={356} label="VELA ENCLAVE · AWS NITRO" />
      <FEye cx={146} cy={150} on={published} />
      <FLink x1={140} x2={154} y={290} />
      <FTank on={step >= 1} cx={352} top={132} bottom={340} rx={60} ry={15} level={level} labelY={base} label="POOL" />
      <FGauge on={shares > 0} x={446} y={172} w={30} h={168} fill={shares} labelY={base + 19} label="YOUR SHARES" />
      <FPeople on={step === 2} cx={552} ys={[158, 244, 330]} labelY={base} label="BORROWERS" />
      <FWallet on={step !== 2} cx={84} cy={290} labelY={base} />
      <FVault on={published} cx={204} cy={290} labelY={base + 19} />
      <FLedger x1={16} x2={250} y={400} active={published} caption={caption} />

      {step === 0 && <Mover2 kind="coinFlat" path={[[128, 282], [170, 238], [204, 282]]} />}
      {step === 1 && <Mover2 kind="packet" path={[[104, 272], [238, 136], [326, 180]]} />}
      {step === 2 &&
        [150, 240, 330].map((y, i) => (
          <Mover2 key={y} kind="coinFlat" delay={i * 420} path={[[540, y], [492, 108], [382, 168]]} />
        ))}
      {step === 3 && (
        <>
          <Mover2 kind="badge" phase="a" path={[[332, 175], [268, 138], [210, 262]]} />
          <Mover2 kind="coinFlat" phase="b" path={[[196, 288], [160, 244], [120, 286]]} />
        </>
      )}
    </>
  );
}

function BorrowScene({ step }: { step: number }) {
  const cash = step === 3 ? 0.55 : 0;
  return (
    <>
      <Board />
      <Oracle on={step === 1} />
      <CageBack />
      <Part on={step >= 1} tone="in">
        <Stack a={12.6} b={2.0} r={0.95} h={step === 3 ? 0.8 : 1.1} rings={3} />
        <Label at={[12.6, 2.0, 1.1]} dy={-20}>
          POOL
        </Label>
      </Part>
      <Part on={step === 0 || step === 2} tone="in">
        <Stack a={10.2} b={3.9} r={0.85} h={1.0} rings={2} />
        <Label at={[10.2, 5.4, 0]} dy={6}>
          YOUR COLLATERAL
        </Label>
      </Part>
      <Part on={step === 3} tone="in">
        <Box a={12.4} b={4.3} wa={0.9} wb={0.9} h={cash} />
        {cash > 0 && (
          <Label at={[12.85, 4.75, cash]} dy={-16}>
            YOUR CASH
          </Label>
        )}
      </Part>
      <CageFront />
      <Custody on={false} />
      <Wallet on={step === 0} />
      <Eye on={step === 1} />
      <Lock on={step !== 1} />
      <Hud
        on={step >= 2}
        title="DEBT vs BORROW LIMIT"
        fill={step >= 2 ? 0.5 : 0}
        tick={0.72}
        warn={false}
        status={step >= 2 ? "WITHIN LIMIT ✓" : "NO DEBT YET"}
        leader={[10.2, 3.9, 1.0]}
      />

      {step === 0 && <Mover kind="packet" path={[WALLET_TOP, [6.2, 3.4, 3.8], [10.4, 3.6, 2.0]]} />}
      {step === 1 && <Mover kind="price" path={[[15.85, 2.05, 2.8], [13.4, 2.6, 3.6], [11.2, 3.4, 2.4]]} />}
      {step === 3 && <Mover kind="coin" path={[[12.6, 2.0, 1.3], [12.9, 3.2, 2.0], [12.85, 4.75, 0.9]]} />}
    </>
  );
}

function LiquidationScene({ step }: { step: number }) {
  const debt = step >= 2 ? 0.45 : 0.9;
  const coll = step === 3 ? 0.7 : 1.1;
  const unhealthy = step <= 1;
  return (
    <>
      <Board />
      <Oracle on={step === 0} b={1.0} />
      <Part on={step >= 1}>
        <Box a={15.3} b={4.0} wa={1.1} wb={1.1} h={0.85} />
        <Stack a={15.85} b={4.55} r={0.35} z={0.85} h={0.3} rings={1} />
        <Label at={[15.85, 6.6, 0]} dy={8}>
          LIQUIDATOR
        </Label>
      </Part>
      <CageBack />
      <Part on tone={unhealthy ? "warn" : "in"}>
        <Stack a={10.4} b={3.6} r={0.9} h={coll} rings={2} />
        <Label at={[10.4, 5.1, 0]} dy={6}>
          COLLATERAL
        </Label>
      </Part>
      <Part on tone={unhealthy ? "warn" : "in"}>
        <Box a={12.3} b={3.9} wa={1} wb={1} h={debt} />
        <Label at={[12.8, 5.5, 0]} dy={6}>
          DEBT
        </Label>
      </Part>
      <CageFront />
      <Custody on={step === 3} label="BASE" />
      <Wallet on={false} label="BORROWER · NOT NAMED" masked />
      <Eye on={step === 3} />
      <Lock on={step <= 2} />
      <Hud
        on
        title="DEBT vs LIQUIDATION LINE"
        fill={step >= 2 ? 0.3 : 0.56}
        tick={step === 3 ? 0.42 : 0.46}
        tickFrom={step === 0 ? 0.8 : undefined}
        warn={unhealthy}
        status={["PRICE DROP: OVER THE LINE", "FOUND BY THE ENCLAVE", "UP TO HALF REPAID", "COLLATERAL SEIZED"][step]}
        leader={[10.4, 3.6, coll]}
      />

      {step === 0 && <Mover kind="price" path={[[15.85, 1.45, 2.8], [13.4, 2.4, 3.6], [11.2, 3.5, 2.4]]} />}
      {step === 1 && <Mover kind="packet" path={[[15.85, 4.55, 1.4], [13.6, 4.2, 2.6], [11.4, 3.8, 1.8]]} />}
      {step === 2 && <Mover kind="coin" path={[[15.85, 4.55, 1.4], [14.2, 4.4, 2.3], [12.8, 4.4, 1.1]]} />}
      {step === 3 && <Mover kind="collateral" path={[[10.4, 3.6, 1.2], [13.2, 4.4, 3.4], [15.85, 4.55, 1.4]]} />}
    </>
  );
}

const ACCOUNTS: Array<[number, number]> = [
  [12.7, 1.8],
  [11.1, 1.8],
  [12.7, 3.9],
  [9.5, 1.8],
  [11.1, 3.9],
  [9.5, 3.9],
];
const TARGET = "11.1,3.9";

function ComplianceScene({ step }: { step: number }) {
  return (
    <>
      <Board />
      <Part on={step !== 2} tone="cy">
        <Box a={15.3} b={3.0} wa={1.1} wb={1.1} h={1.0} />
        <g transform={`translate(${r1(P(15.85, 3.55, 1.0)[0])} ${r1(P(15.85, 3.55, 1.0)[1] - 26)})`} className="pf-key">
          <circle cx="-6" r="5" />
          <path d="M-1 0 h12 M8 0 v4 M11 0 v3" />
        </g>
        <Label at={[15.85, 5.4, 0]} dy={8}>
          AUTHORITY
        </Label>
        {step === 0 && (
          <Label at={[15.85, 3.55, 1.0]} dy={-46} className="pf-note">
            ALLOWLISTED · EXPIRES
          </Label>
        )}
      </Part>
      <CageBack />
      {ACCOUNTS.map(([a, b]) => {
        const target = `${a},${b}` === TARGET;
        const lift = target && step >= 2 ? 0.3 : 0;
        return (
          <Part key={`${a},${b}`} on={target ? step >= 1 : step === 2} tone={target && step >= 1 ? "cy" : "in"}>
            <Box a={a} b={b} wa={0.9} wb={0.9} h={0.6} z={lift} />
            {!target && step >= 2 && (
              <g
                className="pf-mini-lock"
                transform={`translate(${r1(P(a + 0.45, b + 0.45, 0.6)[0])} ${r1(P(a + 0.45, b + 0.45, 0.6)[1] - 2)})`}
              >
                <rect x="-4" y="-2" width="8" height="6" rx="1" />
                <path d="M-2.4 -2 v-1.6 a2.4 2.4 0 0 1 4.8 0 v1.6" />
              </g>
            )}
          </Part>
        );
      })}
      <Label at={[11.1, 5.55, 0]} dy={6} className="pf-label-in">
        ACCOUNTS
      </Label>
      <CageFront />
      <Part on={step === 0}>
        <Box a={4.9} b={2.5} wa={2.6} wb={2.6} h={0.35} />
        <Box a={5.6} b={3.2} wa={1.2} wb={1.2} h={1.35} z={0.35} />
        {[0.75, 1.05, 1.35].map((z) => (
          <polyline key={z} className="pf-detail" points={pts([5.8, 4.4, z], [6.6, 4.4, z])} />
        ))}
        <Label at={[6.2, 5.1, 0]} dy={16}>
          AUTHORITY REGISTRY · BASE
        </Label>
      </Part>
      <Eye on={step === 0 || step === 1} />
      <Lock on={step === 2} />
      {step >= 2 && (
        <g className="pf-report-static">
          {step === 2 && (
            <g transform={`translate(${r1(P(11.55, 4.35, 1.75)[0])} ${r1(P(11.55, 4.35, 1.75)[1])})`} className="pf-m-report pf-pop">
              {SHAPES.report}
            </g>
          )}
        </g>
      )}
      {step === 3 && (
        <Label at={[13.4, 3.0, 4.9]} dy={-14} className="pf-note">
          OFF-CHAIN
        </Label>
      )}

      {step === 0 && <Mover kind="badge" path={[[6.2, 3.8, 1.9], [11.0, 2.4, 5.4], [15.85, 3.55, 1.5]]} />}
      {step === 1 && <Mover kind="request" path={[[15.85, 3.55, 1.4], [13.8, 4.0, 2.6], [11.55, 4.35, 1.0]]} />}
      {step === 3 && <Mover kind="report" path={[[11.55, 4.35, 1.75], [13.4, 3.0, 4.9], [15.85, 3.55, 1.6]]} />}
    </>
  );
}

/* ---------- content ---------- */

type Step = { label: string; text: string };
type Flow = {
  id: string;
  tab: string;
  vb: string;
  fig: string;
  title: string;
  intro: string;
  steps: [Step, Step, Step, Step];
  Scene: (p: { step: number }) => ReactNode;
};

const FLOWS: Flow[] = [
  {
    id: "supply",
    vb: FLAT_VB,
    tab: "Supply",
    fig: "Fig. 01 / How supply works",
    title: "Supply",
    intro:
      "Lend USDC to the pool and earn interest from borrowers. Your balance and earnings are kept inside the enclave, not on-chain.",
    steps: [
      { label: "Deposit", text: "Your wallet sends USDC to Vela's custody contract on Base." },
      { label: "Supply", text: "An encrypted request turns that cash into supplier shares in the pool." },
      { label: "Earn", text: "Borrowers pay interest into the pool, so each share is worth more over time." },
      { label: "Withdraw", text: "The enclave checks your request and signs it. Custody sends USDC to your wallet." },
    ],
    Scene: SupplyScene,
  },
  {
    id: "borrow",
    vb: ISO_VB,
    tab: "Borrow",
    fig: "Fig. 02 / How a borrow works",
    title: "Borrow",
    intro:
      "Borrow USDC against the ETH, ZEN or USDC you've deposited. The enclave checks your position privately, and a refused request looks the same as an approved one.",
    steps: [
      { label: "Request", text: "Your device sends an encrypted borrow request." },
      { label: "Price", text: "DIA oracle prices are delivered to the enclave." },
      {
        label: "Check",
        text: "Each asset counts at part of its value: 80% for ETH, 75% for ZEN, 90% for USDC. That total must cover your debt.",
      },
      { label: "Receive", text: "The USDC lands in your private cash. Moving it to your wallet is a public withdrawal." },
    ],
    Scene: BorrowScene,
  },
  {
    id: "liquidation",
    vb: ISO_VB,
    tab: "Liquidation",
    fig: "Fig. 03 / How liquidation works",
    title: "Liquidation",
    intro:
      "When a position's debt outgrows its collateral, a liquidator repays part of the debt and receives collateral at a discount. The borrower is never named.",
    steps: [
      { label: "Price drops", text: "A new oracle price pushes the position over its liquidation line." },
      { label: "Discover", text: "The enclave finds unhealthy positions and prepares a liquidation. Healthy ones can't be targeted." },
      { label: "Repay", text: "The liquidator repays up to half of the debt, in USDC already held inside Vela." },
      { label: "Seize", text: "The liquidator receives that value in collateral, plus a 5% bonus (10% for ZEN)." },
    ],
    Scene: LiquidationScene,
  },
  {
    id: "compliance",
    vb: ISO_VB,
    tab: "Compliance",
    fig: "Fig. 04 / How a compliance reveal works",
    title: "Compliance reveal",
    intro:
      "An approved authority can request a read-only report on one named account. The report goes only to that authority and is never published.",
    steps: [
      { label: "Approve", text: "The authority is registered on Base and allowlisted by NoctFinance, with an expiry date." },
      { label: "Request", text: "The authority submits an encrypted request for one account. Access and expiry are checked." },
      { label: "Report", text: "The enclave builds a read-only report on that account only: balances, debt and collateral." },
      { label: "Deliver", text: "The authority retrieves the encrypted report and decrypts it locally. The report never goes on-chain." },
    ],
    Scene: ComplianceScene,
  },
];

/* ---------- the section ---------- */

export function ProtocolFigures() {
  const [enhanced, setEnhanced] = useState(false);
  const [tab, setTab] = useState(0);
  const [step, setStep] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    setEnhanced(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([en]) => setVisible(en.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Hovering a step row shows that step, so the write-up and the drawing are one
     control. Autoplay holds while the pointer is on a row and resumes after. */
  const playing = enhanced && auto && visible && !reduced && hover === null;

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setStep((s) => (s + 1) % 4), STEP_MS);
    return () => window.clearTimeout(t);
  }, [playing, step, tab]);

  const selectTab = (i: number) => {
    setTab(i);
    setStep(0);
    setHover(null);
    setAuto(true);
  };
  const selectStep = (i: number) => {
    setStep(i);
    setAuto(false);
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % FLOWS.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + FLOWS.length) % FLOWS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = FLOWS.length - 1;
    else return;
    e.preventDefault();
    selectTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div
      ref={rootRef}
      className={`pf${enhanced ? " is-enhanced" : ""}${playing ? " is-playing" : ""}${visible ? "" : " is-paused"}`}
      style={{ ["--step-ms" as string]: `${STEP_MS}ms` }}
    >
      <div className="pf-tabs" role="tablist" aria-label="How the protocol works">
        {FLOWS.map((fl, i) => (
          <button
            key={fl.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`pf-tab-${fl.id}`}
            aria-selected={tab === i}
            aria-controls={`pf-panel-${fl.id}`}
            tabIndex={tab === i ? 0 : -1}
            className="pf-tab"
            onClick={() => selectTab(i)}
            onKeyDown={(e) => onTabKey(e, i)}
          >
            <span className="pf-tab-n">{String(i + 1).padStart(2, "0")}</span>
            <span className="pf-tab-t">{fl.tab}</span>
          </button>
        ))}
      </div>

      {FLOWS.map((fl, i) => {
        const current = tab === i ? hover ?? step : 0;
        const s = fl.steps[current];
        return (
          <section
            key={fl.id}
            id={`pf-panel-${fl.id}`}
            role={enhanced ? "tabpanel" : undefined}
            aria-labelledby={enhanced ? `pf-tab-${fl.id}` : undefined}
            hidden={enhanced && tab !== i}
            className={`pf-panel pf-flow-${fl.id}`}
          >
            <div className="pf-body">
              <div className="pf-fig">
                <div className="pf-stage">
                  <div className="pf-fig-head">
                    <p className="pf-fig-label">{fl.fig}</p>
                    <button
                      type="button"
                      className="pf-play"
                      onClick={() => setAuto((a) => !a)}
                      aria-label={auto ? "Pause automatic steps" : "Play automatic steps"}
                    >
                      {auto ? "Pause" : "Play"}
                    </button>
                  </div>
                  <svg
                    className="pf-svg"
                    viewBox={fl.vb}
                    preserveAspectRatio="xMidYMid meet"
                    role="img"
                    aria-label={`${fl.fig}. Step ${current + 1}, ${s.label}: ${s.text}`}
                    focusable="false"
                  >
                    <fl.Scene key={`${current}-${visible}`} step={current} />
                  </svg>
                </div>
              </div>

              <div className="pf-side">
                <h3>{fl.title}</h3>
                <p className="pf-intro">{fl.intro}</p>
                <ol className="pf-steps">
                  {fl.steps.map((st, k) => (
                    <li key={st.label}>
                      <button
                        type="button"
                        className={`pf-step${k < current ? " is-done" : ""}`}
                        aria-current={current === k ? "step" : undefined}
                        onClick={() => selectStep(k)}
                        onMouseEnter={() => setHover(k)}
                        onMouseLeave={() => setHover((h) => (h === k ? null : h))}
                        onFocus={() => setHover(k)}
                        onBlur={() => setHover((h) => (h === k ? null : h))}
                        tabIndex={enhanced ? 0 : -1}
                      >
                        <span className="pf-step-track">
                          <span key={`${tab}-${step}-${playing}`} className="pf-step-fill" />
                        </span>
                        <span className="pf-step-n">{String(k + 1).padStart(2, "0")}</span>
                        <span className="pf-step-t">{st.label}</span>
                        <span className="pf-step-d">{st.text}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
