// "El puerto": the look of the Aprende reel on small caps against large caps (2026-12-30). Its machinery (World and its camera,
// Box, Bill, Frame, Head, Card, Src, between/glide/prog, Sign) comes from "La nave" (reels/2026-11-11-neoclouds) by way of
// "El mosaico" (reels/2026-12-28-recompras), on the warm paper of the Aprende line. Its own world: a harbour seen from above,
// the S&P 500 as a row of liners and the Russell 2000 as a swarm of small boats; the same wave rolls through and the boats
// pitch and bob far more than the liners (the example); a pier with two tide posts as tall as each index's average daily move,
// and the year of both indices drawn on a chart card (Yahoo Finance). Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./puerto.css";
import profile from "../../../../channel/instagram-profile.jpg";

export const INK = "#17140f", AMBER = "#e08a00", AMBER2 = "#ffc85c", UP = "#13a067", DOWN = "#d6402f";

const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
export const clamp = (x: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
export const prog = (t: number, at: number, takes: number) => clamp((t - at) / Math.max(takes, 1e-6));
export const ease = (p: number) => OUT(clamp(p));
export const glide = (p: number) => INOUT(clamp(p));
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const es = (n: number, decimals = 0) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: "always" as never }).replace("-", "−");

// ---------------------------------------------------------------- the frame

export const Frame: React.FC<{ world?: React.ReactNode; haze?: number; children?: React.ReactNode }> = ({ world, haze = 0.9, children }) => {
  const t = useSeconds();
  const scene = useScene();
  const film = useFilmSeconds();
  const top = `linear-gradient(180deg, rgba(243,237,225,${haze}) 0%, rgba(243,237,225,${(haze * 0.85).toFixed(3)}) 22%, rgba(243,237,225,0) 40%)`;
  const bottom = `linear-gradient(0deg, rgba(243,237,225,0.96) 0%, rgba(243,237,225,0.96) 20%, rgba(243,237,225,0) 30%)`;
  const warm = `radial-gradient(60% 40% at ${50 + Math.sin(film * 0.3) * 6}% 60%, rgba(255,200,92,0.14), transparent 70%)`;
  return (
    <AbsoluteFill className="hb">
      <div className="world">{world}</div>
      <div className="haze" style={{ background: [top, bottom, warm].join(", ") }} />
      <svg className="grain" width="100%" height="100%">
        <filter id="pu-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={Math.floor(film * 12) % 50} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.4  0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0.10 0" /></filter>
        <rect width="100%" height="100%" filter="url(#pu-grain)" />
      </svg>
      <div className="over">
        <header className="hud">
          <div className="row">
            <span>The Market Hub · <b>Aprende</b></span>
            <span><b>{String(scene.index + 1).padStart(2, "0")}</b> / {String(scene.count).padStart(2, "0")}</span>
          </div>
          <div className="bars">
            {Array.from({ length: scene.count }, (_, i) => (
              <i key={i}><span style={{ transform: `scaleX(${i < scene.index ? 1 : i === scene.index ? clamp(t / Math.max(scene.seconds, 0.1)) : 0})` }} /></i>
            ))}
          </div>
        </header>
        {children}
      </div>
    </AbsoluteFill>
  );
};

export const Head: React.FC<{ kick?: React.ReactNode; style?: React.CSSProperties; children: React.ReactNode }> = ({ kick, style, children }) => {
  const t = useSeconds();
  const p = ease(prog(t, 0, 0.5));
  return (
    <div className="head" style={style}>
      {kick && <p className="kick" style={{ opacity: clamp(0.4 + p), transform: `translateY(${(1 - p) * 10}px)` }}>{kick}</p>}
      {children}
    </div>
  );
};

const LIT: Record<string, [string, string]> = { amber: [AMBER, "#f2a92c"], up: [UP, "#3cc58b"], down: [DOWN, "#ef6a55"] };
/** The words of the headline that carry it: amber sweeps over them when their cue is said (with no cue, lit from frame 0). */
export const Hi: React.FC<{ say?: string | number; tone?: "amber" | "up" | "down"; children: React.ReactNode }> = ({ say, tone = "amber", children }) => {
  const at = useSay(say);
  const t = useSeconds();
  const p = say === undefined ? 1 : ease(prog(t, at - 0.05, 0.6));
  const [a, b] = LIT[tone];
  const edge = (p * 100).toFixed(1);
  return <span className="hi" style={{ backgroundImage: `linear-gradient(90deg, ${a} 0%, ${b} ${edge}%, ${INK} ${edge}%)` }}>{children}</span>;
};

export const Card: React.FC<{ say?: string | number; gone?: string | number; tone?: "key" | "amber" | "up" | "down"; className?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({
  say, gone, tone, className = "", style, children,
}) => {
  const t = useSeconds();
  const at = useSay(say), out = useSay(gone);
  const p = say === undefined ? 1 : ease(prog(t, at, 0.55));
  const q = gone === undefined ? 0 : ease(prog(t, out, 0.4));
  if (p <= 0 || q >= 1) return null;
  return (
    <div className={`card${tone ? ` ${tone}` : ""} ${className}`}
      style={{ ...style, opacity: clamp(p * 1.8) * (1 - q), transform: `translateY(${((1 - p) * 34 - q * 20).toFixed(2)}px) scale(${(0.96 + 0.04 * p).toFixed(4)})` }}>
      {children}
    </div>
  );
};

export const Num: React.FC<{ to: number; from?: number; decimals?: number; prefix?: string; suffix?: string; say?: string | number; takes?: number; className?: string; style?: React.CSSProperties }> = ({
  to, from = 0, decimals = 0, prefix = "", suffix = "", say, takes = 1.2, className = "num", style,
}) => {
  const t = useSeconds();
  const at = useSay(say);
  const p = say === undefined ? 1 : ease(prog(t, at, takes));
  return <span className={className} style={style}>{prefix}{es(mix(from, to, p), decimals)}{suffix}</span>;
};

export const Logo: React.FC<{ name: string; h?: number; style?: React.CSSProperties }> = ({ name, h = 64, style }) => (
  <span className="logo" style={{ height: h, ...style }}><Img src={logoUrl(name)} alt={name} /></span>
);

export const Src: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <p className="src" style={style}>{children}</p>;
export const Ej: React.FC = () => <span className="ej">Ejemplo</span>;

// ---------------------------------------------------------------- the world

export type Cam = { rx: number; rz: number; x: number; y: number; z?: number; oy?: number };
const CamContext = createContext<Cam>({ rx: 60, rz: -30, x: 0, y: 0 });
export const useCam = () => useContext(CamContext);
export const between = (a: Cam, b: Cam, p: number): Cam => ({
  rx: mix(a.rx, b.rx, p), rz: mix(a.rz, b.rz, p), x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), z: mix(a.z ?? 0, b.z ?? 0, p), oy: mix(a.oy ?? 0, b.oy ?? 0, p),
});

export const World: React.FC<{ cam: Cam; children: React.ReactNode }> = ({ cam, children }) => (
  <CamContext.Provider value={cam}>
    <div className="cam" style={{ transform: `translate3d(0px, ${(cam.oy ?? 0).toFixed(2)}px, ${(cam.z ?? 0).toFixed(2)}px) rotateX(${cam.rx.toFixed(3)}deg) rotateZ(${cam.rz.toFixed(3)}deg) translate3d(${(-cam.x).toFixed(2)}px, ${(-cam.y).toFixed(2)}px, 0px)` }}>
      {children}
    </div>
  </CamContext.Provider>
);

type Faces = { top?: string; front?: string; side?: string };
export const Box: React.FC<{
  x: number; y: number; z?: number; w: number; d: number; h: number; faces: Faces;
  front?: React.ReactNode; top?: React.ReactNode; edge?: string; opacity?: number;
}> = ({ x, y, z = 0, w, d, h, faces, front, top, edge, opacity = 1 }) => {
  if (h <= 0.01 || opacity <= 0) return null;
  const f = (n: number) => n.toFixed(2);
  const base: React.CSSProperties = { opacity, boxShadow: edge };
  return (
    <>
      <div className="face" style={{ ...base, left: x, top: y, width: w, height: d, background: faces.top, transform: `translateZ(${f(z + h)}px)` }}>{top}</div>
      <div className="face" style={{ ...base, left: x, top: y + d - h, width: w, height: h, background: faces.front, transformOrigin: "50% 100%", transform: `translateZ(${f(z)}px) rotateX(-90deg)` }}>{front}</div>
      <div className="face" style={{ ...base, left: x + w - h, top: y, width: h, height: d, background: faces.side, transformOrigin: "100% 50%", transform: `translateZ(${f(z)}px) rotateY(90deg)` }} />
      <div className="face" style={{ ...base, left: x, top: y, width: h, height: d, background: faces.side, transformOrigin: "0% 50%", transform: `translateZ(${f(z)}px) rotateY(-90deg)` }} />
    </>
  );
};

export const Bill: React.FC<{ x: number; y: number; z?: number; anchor?: "foot" | "middle"; opacity?: number; scale?: number; children: React.ReactNode }> = ({
  x, y, z = 0, anchor = "foot", opacity = 1, scale = 1, children,
}) => {
  const cam = useCam();
  if (opacity <= 0) return null;
  return (
    <div className="face" style={{ left: 0, top: 0, opacity, transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateZ(${(-cam.rz).toFixed(3)}deg) rotateX(${(-cam.rx).toFixed(3)}deg) scale(${scale}) translate(-50%, ${anchor === "foot" ? "-100%" : "-50%"})` }}>
      {children}
    </div>
  );
};

/** The floor: warm paper with a fine grid of ink, centred on (cx, cy). */
export const Floor: React.FC<{ cx?: number; cy?: number; w?: number; d?: number; step?: number }> = ({ cx = 0, cy = 0, w = 3000, d = 3000, step = 60 }) => (
  <div className="face" style={{
    left: cx - w / 2, top: cy - d / 2, width: w, height: d,
    background: [
      "radial-gradient(50% 50% at 50% 50%, rgba(243,237,225,0) 40%, #f3ede1 78%)",
      `repeating-linear-gradient(0deg, rgba(23,20,15,0.08) 0 1.5px, transparent 1.5px ${step}px)`,
      `repeating-linear-gradient(90deg, rgba(23,20,15,0.08) 0 1.5px, transparent 1.5px ${step}px)`,
      "#efe7d7",
    ].join(", "),
  }} />
);


export const Sign: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div className="sign" style={style}><Img src={profile} alt="" /><span>{children}</span></div>
);





// ---------------------------------------------------------------- the harbour

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const tone = (h: string, f: number) => {
  const [r, g, b] = hex(h).map((v) => Math.round(f >= 1 ? v + (255 - v) * (f - 1) : v * f));
  return `rgb(${r},${g},${b})`;
};
export const paint = (h: string) => ({ top: tone(h, 1.35), front: `linear-gradient(180deg, ${tone(h, 1.05)}, ${tone(h, 0.82)})`, side: tone(h, 0.68) });


/** The swell: one wave rolling along x, its crests LAMBDA px apart, moving at SPEED px/s. Stripes and boats share its phase. */
export const LAMBDA = 420, SPEED = 170;
export const phase = (x: number, t: number) => (2 * Math.PI * (x - SPEED * t)) / LAMBDA;

/** The water: blue-grey paper with the swell's crests as light stripes that move with the wave, centred on (cx, cy). */
export const Water: React.FC<{ cx?: number; cy?: number; w?: number; d?: number; amp?: number }> = ({ cx = 0, cy = 0, w = 4400, d = 3400, amp = 1 }) => {
  const t = useSeconds();
  const left = cx - w / 2;
  // a crest sits where phase = pi/2 (top of the sine): x = SPEED t + LAMBDA/4 (mod LAMBDA)
  const off = (((SPEED * t + LAMBDA / 4 - left) % LAMBDA) + LAMBDA) % LAMBDA;
  const a = (0.10 + 0.30 * amp).toFixed(3);
  return (
    <div className="face" style={{
      left, top: cy - d / 2, width: w, height: d,
      background: [
        "radial-gradient(50% 50% at 50% 50%, rgba(243,237,225,0) 45%, #f3ede1 80%)",
        `repeating-linear-gradient(90deg, rgba(255,255,255,0) 0px, rgba(255,255,255,${a}) ${LAMBDA * 0.42}px, rgba(255,255,255,0) ${LAMBDA * 0.58}px, rgba(255,255,255,0) ${LAMBDA}px)`,
        "repeating-linear-gradient(0deg, rgba(23,40,60,0.06) 0 1.5px, transparent 1.5px 60px)",
        "linear-gradient(180deg, #c9dbe0, #bcd2d9)",
      ].join(", "),
      backgroundPosition: `0 0, ${(off - LAMBDA / 2).toFixed(1)}px 0, 0 0, 0 0`,
    }} />
  );
};

/** A floating thing at (x, y): it bobs and pitches with the swell, `resp` (0 → 1) of a small boat's motion. */
export const Float: React.FC<{ x: number; y: number; resp: number; amp?: number; seed?: number; children: React.ReactNode }> = ({ x, y, resp, amp = 1, seed = 0, children }) => {
  const t = useSeconds();
  const ph = phase(x, t) + seed;
  const bob = Math.sin(ph) * 16 * resp * amp;
  const pitch = Math.cos(ph) * 16 * resp * amp;
  const roll = Math.sin(ph * 0.7 + seed * 3) * 7 * resp * amp;
  return (
    <div className="grp" style={{ transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${bob.toFixed(2)}px) rotateY(${pitch.toFixed(3)}deg) rotateX(${roll.toFixed(3)}deg)` }}>
      {children}
    </div>
  );
};

const NAVY = paint("#2e4a6e"), WHITE = { top: "#fffdf8", front: "linear-gradient(180deg,#fffdf8,#e9e2d4)", side: "#d9d2c4" }, RED = paint(DOWN), BOAT = paint(AMBER);
/** A liner (the large caps): a long navy hull, a white deck house and two funnels; centred on its own (0, 0). */
export const Liner: React.FC<{ len?: number; beam?: number }> = ({ len = 380, beam = 84 }) => (
  <>
    <Box x={-len / 2} y={-beam / 2} w={len} d={beam} h={46} faces={{ ...NAVY, top: "#f6f1e6" }} />
    <Box x={-len * 0.28} y={-beam * 0.34} w={len * 0.5} d={beam * 0.68} z={46} h={44} faces={WHITE} />
    <Box x={-len * 0.18} y={-14} w={28} d={28} z={90} h={46} faces={RED} />
    <Box x={len * 0.02} y={-14} w={28} d={28} z={90} h={46} faces={RED} />
  </>
);
/** A small boat (the small caps): an amber hull and a little cabin. */
export const Boat: React.FC<{ len?: number; beam?: number; tint?: string }> = ({ len = 74, beam = 32, tint }) => (
  <>
    <Box x={-len / 2} y={-beam / 2} w={len} d={beam} h={16} faces={tint ? paint(tint) : BOAT} />
    <Box x={-len * 0.12} y={-beam * 0.3} w={len * 0.3} d={beam * 0.6} z={16} h={16} faces={WHITE} />
  </>
);

/** The fleets: liners in a column on the left, boats in a loose swarm on the right. */
export const LINERS: [number, number][] = [[-560, -330], [-560, -110], [-560, 110], [-560, 330]];
export const boatsAt = (n: number, x0 = 60, y0 = -420, cols = 8, gx = 120, gy = 84): [number, number][] =>
  Array.from({ length: n }, (_, i) => {
    const c = i % cols, r = Math.floor(i / cols);
    const j = Math.sin(i * 12.9898) * 43758.5453; const fr = j - Math.floor(j);
    return [x0 + c * gx + (r % 2) * gx * 0.5 + (fr - 0.5) * 30, y0 + r * gy + (fr - 0.5) * 20];
  });
export const Harbour: React.FC<{ boats?: number; amp?: number; show?: number; liners?: [number, number][]; boatList?: [number, number][] }> = ({ boats = 40, amp = 1, show = 1, liners = LINERS, boatList }) => {
  const list = boatList ?? boatsAt(boats);
  return (
    <>
      {liners.map(([x, y], i) => <Float key={`l${i}`} x={x} y={y} resp={0.12} amp={amp} seed={i}><Liner /></Float>)}
      {list.map(([x, y], i) => (ease(clamp(show * 1.4 - i / list.length * 0.4)) > 0.02 ?
        <Float key={`b${i}`} x={x} y={y} resp={1} amp={amp * ease(clamp(show * 1.4 - i / list.length * 0.4))} seed={i * 0.37}><Boat /></Float> : null))}
    </>
  );
};

/** A tide post on the pier: a column `h` px tall. */
export const Post: React.FC<{ x: number; y?: number; h: number; color: string; w?: number }> = ({ x, y = 0, h, color, w = 110 }) => (
  <Box x={x - w / 2} y={y - w / 2} w={w} d={w} h={h} faces={paint(color)} />
);
export const Pier: React.FC<{ x?: number; y?: number; w?: number; d?: number }> = ({ x = -500, y = -120, w = 1000, d = 240 }) => (
  <Box x={x} y={y} w={w} d={d} h={30} faces={{ top: "repeating-linear-gradient(90deg,#b98d5a 0 46px,#a67b4b 46px 50px)", front: "#8a6239", side: "#74512f" }} />
);
