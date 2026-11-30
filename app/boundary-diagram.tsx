"use client";

import { useEffect, useRef, useState } from "react";

/**
 * "The boundary" — the one picture the whole pitch rests on.
 *
 *   your device  --encrypted requests-->  Vela enclave  --signed result-->  Base chain
 *
 * It plays on a loop by itself (CSS only, no libraries) and has one control: a
 * You / Observer switch. In Observer view everything an outsider cannot see is
 * redacted or dimmed, so the visitor sees the claim instead of reading it.
 *
 * What it shows is limited to the code-verified fact sheet: deposits and
 * withdrawals are public where funds cross into Vela, the enclave's state is
 * encrypted with only a state root on-chain, results are attested and verified
 * on-chain, and one named account can be revealed to an allowlisted authority.
 * The amounts drawn are samples and the diagram says so.
 *
 * Two layouts are rendered (wide, tall) and CSS shows one, because a 960-unit
 * canvas squeezed to a phone would shrink its labels below legibility.
 *
 * Without JS the loop still runs (it is CSS) in the "You" view and the switch is
 * hidden. With reduced motion it shows the finished frame, complete and still.
 */

type Lens = "you" | "observer";

type Rect = { x: number; y: number; w: number; h: number };

type Layout = {
  id: "wide" | "tall";
  W: number;
  H: number;
  device: Rect;
  vault: Rect;
  chain: Rect;
  /** Where request packets start and how far they travel (into the vault wall). */
  packet: { x: number; y: number; dx: number; dy: number };
  /** Where the signed seal starts and how far it travels (to the chain). */
  seal: { x: number; y: number; dx: number; dy: number };
  /** Dashed connector lines. */
  inLine: [number, number, number, number];
  outLine: [number, number, number, number];
  rowsX: number;
  rowsY: number;
  rowW: number;
  rowH: number;
  rowGap: number;
  chainLines: { y: number }[];
  authority: Rect;
  authorityText: string[];
  authorityLink: [number, number, number, number];
  title: { x: number; y: number };
};

const WIDE: Layout = {
  id: "wide",
  W: 960,
  H: 412,
  device: { x: 16, y: 89, w: 176, h: 150 },
  vault: { x: 336, y: 16, w: 288, h: 330 },
  chain: { x: 768, y: 16, w: 176, h: 330 },
  packet: { x: 200, y: 164, dx: 134, dy: 0 },
  seal: { x: 480, y: 296, dx: 276, dy: 0 },
  inLine: [192, 164, 336, 164],
  outLine: [624, 296, 768, 296],
  rowsX: 352,
  rowsY: 76,
  rowW: 256,
  rowH: 38,
  rowGap: 8,
  chainLines: [{ y: 118 }, { y: 184 }, { y: 296 }],
  authority: { x: 396, y: 366, w: 168, h: 34 },
  authorityText: ["Authority · 1 account"],
  authorityLink: [480, 366, 480, 346],
  title: { x: 480, y: 46 },
};

const TALL: Layout = {
  id: "tall",
  W: 360,
  H: 884,
  device: { x: 40, y: 16, w: 280, h: 100 },
  vault: { x: 24, y: 200, w: 312, h: 336 },
  chain: { x: 40, y: 612, w: 280, h: 256 },
  packet: { x: 180, y: 124, dx: 0, dy: 74 },
  seal: { x: 180, y: 488, dx: 0, dy: 116 },
  inLine: [180, 116, 180, 200],
  outLine: [180, 536, 180, 612],
  rowsX: 40,
  rowsY: 254,
  rowW: 280,
  rowH: 44,
  rowGap: 10,
  chainLines: [{ y: 712 }, { y: 772 }, { y: 832 }],
  authority: { x: 196, y: 548, w: 140, h: 46 },
  authorityText: ["Authority", "one account"],
  authorityLink: [266, 548, 266, 536],
  title: { x: 180, y: 232 },
};

// Samples, labelled as such on the diagram.
const ROWS: Array<[string, string]> = [
  ["Supplied", "500 USDC"],
  ["Collateral", "0.4 ETH"],
  ["Debt", "200 USDC"],
  ["Health", "2.1"],
];

const ALT =
  "Diagram. A request is encrypted on your device and sent to the Vela enclave, which runs on AWS Nitro. Inside, your positions stay encrypted. The enclave signs the result and posts it to the Base chain, where only the fact that a request was processed and a changing state root are public. One named account can be revealed to an allowlisted authority.";

function Scene({ L }: { L: Layout }) {
  const t = L.id;
  const rowY = (i: number) => L.rowsY + i * (L.rowH + L.rowGap);
  const tall = L.id === "tall";
  const cx = (r: Rect) => r.x + r.w / 2;

  return (
    <svg
      className={`bd-svg bd-${L.id}`}
      viewBox={`0 0 ${L.W} ${L.H}`}
      role="img"
      aria-label={ALT}
      focusable="false"
    >
      <defs>
        <linearGradient id={`bd-grad-${t}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#a3e635" />
        </linearGradient>
        <pattern
          id={`bd-hatch-${t}`}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="6" height="6" fill="#0a0e0c" />
          <rect width="2" height="6" fill="rgba(255,255,255,0.10)" />
        </pattern>
        <filter id={`bd-glow-${t}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ---- your device ---- */}
      <g className="bd-device">
        <rect className="bd-node" x={L.device.x} y={L.device.y} width={L.device.w} height={L.device.h} rx="16" />
        {/* a drawn phone with a padlock on its screen */}
        <g transform={`translate(${tall ? L.device.x + 56 : cx(L.device)} ${tall ? L.device.y + 50 : L.device.y + 62})`}>
          <rect x="-15" y="-26" width="30" height="52" rx="6" className="bd-icon" />
          <path d="M-4 -4 v-3 a4 4 0 0 1 8 0 v3 M-6 -4 h12 v10 h-12 z" className="bd-icon" />
        </g>
        <text
          className="bd-label"
          x={tall ? L.device.x + 100 : cx(L.device)}
          y={tall ? L.device.y + 44 : L.device.y + 112}
          textAnchor={tall ? "start" : "middle"}
        >
          Your device
        </text>
        <text
          className="bd-sub"
          x={tall ? L.device.x + 100 : cx(L.device)}
          y={tall ? L.device.y + 64 : L.device.y + 132}
          textAnchor={tall ? "start" : "middle"}
        >
          encrypts a request
        </text>
      </g>

      {/* ---- connectors ---- */}
      <line className="bd-line bd-in-line" x1={L.inLine[0]} y1={L.inLine[1]} x2={L.inLine[2]} y2={L.inLine[3]} />
      <line className="bd-line bd-out-line" x1={L.outLine[0]} y1={L.outLine[1]} x2={L.outLine[2]} y2={L.outLine[3]} />

      {/* ---- the enclave ---- */}
      <g className="bd-vault-g">
        <rect className="bd-vault" x={L.vault.x} y={L.vault.y} width={L.vault.w} height={L.vault.h} rx="22" />
        <text className="bd-label" x={L.title.x} y={L.title.y} textAnchor="middle">
          Vela enclave
        </text>
        <text className="bd-sub" x={L.title.x} y={L.title.y + 18} textAnchor="middle">
          AWS Nitro
        </text>

        {ROWS.map(([k, v], i) => {
          const y = rowY(i);
          return (
            <g key={k} className={`bd-row bd-row-${i}`}>
              <rect className="bd-row-bg" x={L.rowsX} y={y} width={L.rowW} height={L.rowH} rx="10" />
              <rect className="bd-row-glow" x={L.rowsX} y={y} width={L.rowW} height={L.rowH} rx="10" />
              <text className="bd-key" x={L.rowsX + 14} y={y + L.rowH / 2 + 4}>
                {k}
              </text>
              <text className="bd-val" x={L.rowsX + L.rowW - 14} y={y + L.rowH / 2 + 5} textAnchor="end">
                {v}
              </text>
              <rect
                className="bd-redact"
                x={L.rowsX}
                y={y}
                width={L.rowW}
                height={L.rowH}
                rx="10"
                fill={`url(#bd-hatch-${t})`}
              />
            </g>
          );
        })}

        {/* where the enclave signs its result */}
        <g className="bd-signer" transform={`translate(${L.seal.x} ${L.seal.y})`}>
          <circle r="15" className="bd-signer-ring" />
          <text className="bd-sub" y="34" textAnchor="middle">
            signs result
          </text>
        </g>
      </g>

      {/* ---- authority: one account, on request ---- */}
      <g className="bd-authority">
        <line
          className="bd-line bd-auth-line"
          x1={L.authorityLink[0]}
          y1={L.authorityLink[1]}
          x2={L.authorityLink[2]}
          y2={L.authorityLink[3]}
        />
        <rect className="bd-node" x={L.authority.x} y={L.authority.y} width={L.authority.w} height={L.authority.h} rx="10" />
        {/* a drawn key */}
        <g transform={`translate(${L.authority.x + 18} ${L.authority.y + L.authority.h / 2})`}>
          <circle r="4.5" className="bd-icon" cx="-2" />
          <path d="M2.5 0 h9 M8 0 v4 M11.5 0 v3" className="bd-icon" />
        </g>
        {L.authorityText.map((line, i) => (
          <text
            key={line}
            className="bd-sub bd-auth-text"
            x={L.authority.x + 40}
            y={L.authority.y + L.authority.h / 2 + 4 + (i - (L.authorityText.length - 1) / 2) * 15}
          >
            {line}
          </text>
        ))}
      </g>

      {/* ---- the public chain ---- */}
      <g className="bd-chain-g">
        <rect className="bd-node" x={L.chain.x} y={L.chain.y} width={L.chain.w} height={L.chain.h} rx="16" />
        <text className="bd-label" x={tall ? L.chain.x + 20 : cx(L.chain)} y={L.chain.y + 32} textAnchor={tall ? "start" : "middle"}>
          Base chain
        </text>
        <text className="bd-sub" x={tall ? L.chain.x + 20 : cx(L.chain)} y={L.chain.y + 50} textAnchor={tall ? "start" : "middle"}>
          public
        </text>

        {/* empty ledger slots: the public record has room for entries even
            between events, so the box never reads as blank */}
        {L.chainLines.map((cl) => (
          <rect
            key={cl.y}
            className="bd-slot"
            x={L.chain.x + 8}
            y={cl.y - 28}
            width={L.chain.w - 16}
            height={50}
            rx="9"
          />
        ))}

        {/* a request was processed — its existence is public, its content is not */}
        <g className="bd-cl bd-cl-deposit">
          <text className="bd-key" x={L.chain.x + 16} y={L.chainLines[0].y - 8}>
            request
          </text>
          <text className="bd-pub" x={L.chain.x + 16} y={L.chainLines[0].y + 12}>
            #4821 processed
          </text>
        </g>
        {/* state root — changes, says nothing */}
        <g className="bd-cl-root">
          <text className="bd-key" x={L.chain.x + 16} y={L.chainLines[1].y - 8}>
            state root
          </text>
          <text className="bd-pub bd-hash bd-hash-a" x={L.chain.x + 16} y={L.chainLines[1].y + 12}>
            0x4f…a1
          </text>
          <text className="bd-pub bd-hash bd-hash-b" x={L.chain.x + 16} y={L.chainLines[1].y + 12}>
            0x9c…3e
          </text>
        </g>
        {/* attestation — verified */}
        <g className="bd-cl bd-cl-attest">
          <text className="bd-key" x={L.chain.x + 16} y={L.chainLines[2].y - 8}>
            attestation
          </text>
          <text className="bd-pub bd-ok" x={L.chain.x + 16} y={L.chainLines[2].y + 12}>
            ✓ verified
          </text>
        </g>
      </g>

      {/* ---- things in motion ---- */}
      {[0, 1, 2].map((n) => (
        <g key={n} transform={`translate(${L.packet.x} ${L.packet.y})`} className="bd-packet-pos">
          <g
            className={`bd-packet bd-packet-${n}`}
            style={{ ["--dx" as string]: `${L.packet.dx}px`, ["--dy" as string]: `${L.packet.dy}px` }}
            filter={`url(#bd-glow-${t})`}
          >
            <rect x="-14" y="-8" width="28" height="16" rx="8" className="bd-packet-body" />
            <path d="M-3 0.5 v-2 a3 3 0 0 1 6 0 v2 M-4.5 0.5 h9 v5 h-9 z" className="bd-packet-lock" />
          </g>
        </g>
      ))}

      <g transform={`translate(${L.seal.x} ${L.seal.y})`} className="bd-seal-pos">
        <g
          className="bd-seal"
          style={{ ["--dx" as string]: `${L.seal.dx}px`, ["--dy" as string]: `${L.seal.dy}px` }}
          filter={`url(#bd-glow-${t})`}
        >
          <circle r="13" fill={`url(#bd-grad-${t})`} />
          <path d="M-5 0.5 l3.6 3.8 l7-8" className="bd-seal-check" />
        </g>
      </g>
    </svg>
  );
}


/* ------------------------------------------------------------------------
   3D version (desktop only). CSS 3D transforms, no library.

   A 1000 x 540 stage rotated a little in perspective. The enclave is a real
   box of glass with the ledger rows floating inside it at different depths;
   the device and chain are slabs with thickness. Observer view frosts the
   glass over and blurs what is behind it. The stage tilts toward the pointer.

   Text stays on front-facing planes so it stays sharp. Anything with 3D
   children never gets opacity or backdrop-filter (both flatten the subtree),
   so dimming uses animated custom properties on leaf elements instead.
   ------------------------------------------------------------------------ */

const STAGE_W = 1000;
const STAGE_H = 540;

function Stage3D({ paused }: { paused: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  const [scale, setScale] = useState(0.8);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  // Fit: as wide as the column allows, no taller than the screen has room for.
  useEffect(() => {
    const fit = () => {
      const w = wrapRef.current?.parentElement?.clientWidth ?? 1000;
      const availH = Math.max(300, window.innerHeight - 300);
      setScale(Math.min(w / STAGE_W, availH / STAGE_H));
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (wrapRef.current?.parentElement) ro.observe(wrapRef.current.parentElement);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  // Pointer tilt, eased, plus a very slow idle sway so it is never dead still.
  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    if (!wrap || !stage) return;
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
    };
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    const loop = (t: number) => {
      if (!pausedRef.current) {
        cx += (tx - cx) * 0.06;
        cy += (ty - cy) * 0.06;
        const sway = Math.sin(t / 3200) * 1.2;
        stage.style.setProperty("--rx", `${10 - cy * 5}deg`);
        stage.style.setProperty("--ry", `${-16 + cx * 7 + sway}deg`);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const rows = ROWS.map(([k, v], i) => ({ k, v, y: 84 + i * 58, z: 44 - i * 26, i }));

  return (
    <div
      ref={wrapRef}
      className="b3"
      role="img"
      aria-label={ALT}
      style={{ width: STAGE_W * scale, height: STAGE_H * scale }}
    >
      <div className="b3-scale" style={{ transform: `scale(${scale})` }} aria-hidden="true">
        <div className="b3-stage" ref={stageRef}>
          {/* ground shadows */}
          <span className="b3-shadow" style={{ left: -10, top: 265, width: 240, height: 150, transform: "translate3d(0,0,50px) rotateX(90deg)" }} />
          <span className="b3-shadow" style={{ left: 290, top: 305, width: 380, height: 230, transform: "rotateX(90deg)" }} />
          <span className="b3-shadow" style={{ left: 740, top: 345, width: 260, height: 150, transform: "rotateX(90deg)" }} />

          {/* connectors, on the stage floor plane of each part */}
          <span className="b3-wire b3-wire-in" style={{ left: 208, top: 244, width: 124, transform: "translateZ(56px)" }} />
          <span className="b3-wire b3-wire-out" style={{ left: 626, top: 376, width: 138, transform: "translateZ(40px)" }} />
          <span className="b3-wire b3-wire-auth" style={{ left: 480, top: 418, height: 36, transform: "translateZ(30px)" }} />

          {/* your device */}
          <div className="b3-card b3-actor" style={{ left: 20, top: 150, width: 190, height: 190, transform: "translateZ(50px)" }}>
            <svg viewBox="-20 -30 40 60" width="40" height="60" className="b3-ico">
              <rect x="-15" y="-26" width="30" height="52" rx="6" className="bd-icon" />
              <path d="M-4 -4 v-3 a4 4 0 0 1 8 0 v3 M-6 -4 h12 v10 h-12 z" className="bd-icon" />
            </svg>
            <p className="b3-label">Your device</p>
            <p className="b3-sub">encrypts a request</p>
          </div>

          {/* the enclave: a glass box with a ledger floating inside it */}
          <div className="b3-vault" style={{ left: 330, top: 40, width: 300, height: 380 }}>
            <span className="b3-face b3-face-back" />
            <span className="b3-face b3-face-left" />
            <span className="b3-face b3-face-right" />
            <span className="b3-face b3-face-top" />
            <span className="b3-face b3-face-bottom" />

            {rows.map((r) => (
              <div key={r.k} className={`b3-plate b3-plate-${r.i}`} style={{ top: r.y, transform: `translateZ(${r.z}px)` }}>
                <span className="b3-plate-glow" />
                <span className="bd-key">{r.k}</span>
                <span className="bd-val">{r.v}</span>
              </div>
            ))}

            <div className="b3-face b3-face-front">
              <p className="b3-label b3-vtitle">Vela enclave</p>
              <p className="b3-sub b3-vsub">AWS Nitro</p>
            </div>
            <span className="b3-frost" />

            <div className="b3-signer" style={{ transform: "translateZ(74px)" }}>
              <span className="b3-signer-ring" />
              <p className="b3-sub">signs result</p>
            </div>
          </div>

          {/* the public chain: a slab */}
          <div className="b3-chain" style={{ left: 760, top: 40, width: 220, height: 380 }}>
            <span className="b3-face b3-chain-back" />
            <span className="b3-face b3-chain-side" />
            <span className="b3-face b3-chain-side b3-chain-side-r" />
            <div className="b3-chain-front">
              <p className="b3-label">Base chain</p>
              <p className="b3-sub">public</p>
              <div className="b3-slot" style={{ top: 86 }} />
              <div className="b3-slot" style={{ top: 156 }} />
              <div className="b3-slot" style={{ top: 312 }} />
              <div className="b3-entry b3-entry-req" style={{ top: 90 }}>
                <span className="bd-key">request</span>
                <span className="bd-pub">#4821 processed</span>
              </div>
              <div className="b3-entry" style={{ top: 160 }}>
                <span className="bd-key">state root</span>
                <span className="bd-pub b3-hash-a">0x4f…a1</span>
                <span className="bd-pub b3-hash-b">0x9c…3e</span>
              </div>
              <div className="b3-entry b3-entry-att" style={{ top: 316 }}>
                <span className="bd-key">attestation</span>
                <span className="bd-pub bd-ok">✓ verified</span>
              </div>
            </div>
          </div>

          {/* authority */}
          <div className="b3-auth" style={{ left: 396, top: 454, transform: "translateZ(30px)" }}>
            <svg viewBox="-12 -8 40 16" width="30" height="12" className="b3-key-ico">
              <circle r="4.5" cx="-2" className="bd-icon" />
              <path d="M2.5 0 h9 M8 0 v4 M11.5 0 v3" className="bd-icon" />
            </svg>
            <span>Authority · 1 account</span>
          </div>

          {/* things in motion */}
          {[0, 1, 2].map((n) => (
            <span
              key={n}
              className={`b3-packet b3-packet-${n}`}
              style={{ left: 212, top: 236, ["--dx" as string]: "116px", ["--dz" as string]: "14px" }}
            >
              <svg viewBox="-14 -8 28 16" width="28" height="16">
                <rect x="-14" y="-8" width="28" height="16" rx="8" className="bd-packet-body" />
                <path d="M-3 0.5 v-2 a3 3 0 0 1 6 0 v2 M-4.5 0.5 h9 v5 h-9 z" className="bd-packet-lock" />
              </svg>
            </span>
          ))}
          <span className="b3-seal" style={{ left: 396, top: 364, ["--dx" as string]: "354px", ["--dz" as string]: "-52px" }}>
            <svg viewBox="-13 -13 26 26" width="26" height="26">
              <circle r="13" fill="url(#b3-grad)" />
              <path d="M-5 0.5 l3.6 3.8 l7-8" className="bd-seal-check" />
              <defs>
                <linearGradient id="b3-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#22d3ee" />
                  <stop offset="1" stopColor="#a3e635" />
                </linearGradient>
              </defs>
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

export function BoundaryDiagram({ title }: { title: string }) {
  const [enhanced, setEnhanced] = useState(false);
  const [lens, setLens] = useState<Lens>("you");
  const [paused, setPaused] = useState(false);
  const [use3d, setUse3d] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => setEnhanced(true), []);

  // 3D is an enhancement: wide screens, motion allowed, 3D transforms supported.
  // Everywhere else (phones, reduced motion, no JS) the flat diagram stays.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 721px) and (prefers-reduced-motion: no-preference)");
    const update = () => setUse3d(mq.matches && CSS.supports("transform-style", "preserve-3d"));
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Stop the loop while it is off screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([en]) => setPaused(!en.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const caption =
    lens === "you"
      ? "You can read your own position. The enclave keeps it encrypted."
      : "For a borrow or repay, an observer sees only that a request was processed and the state root changed.";

  return (
    <div
      ref={rootRef}
      className={`bd${enhanced ? " is-enhanced" : ""} bd-lens-${lens}${paused ? " is-paused" : ""}${use3d ? " is-3d" : ""}`}
    >
      <div className="bd-bar">
        <h2 className="bd-title reveal">{title}</h2>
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

      <div className="bd-canvas">
        {use3d ? <Stage3D paused={paused} /> : <Scene L={WIDE} />}
        <Scene L={TALL} />
      </div>

      <div className="bd-foot">
        <p className="bd-caption" aria-live="polite">
          {caption}
        </p>
        <p className="bd-illus">Illustrative values</p>
      </div>
    </div>
  );
}
