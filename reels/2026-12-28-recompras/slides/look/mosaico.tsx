// "El mosaico": the look of the Aprende reel on share buybacks (2026-12-28). Its machinery (World and its camera, Box, Bill,
// Frame, Head, Card, Src, between/glide/prog, Sign) comes from "La nave" (reels/2026-11-11-neoclouds) by way of "La tarta"
// (reels/2026-12-25-dividendo-ex-dividendo), on the warm paper of the Aprende line. Its own world: a company drawn as a
// square of a hundred blocks on a plinth, one of them amber (yours, the example); the blocks bought back rise off the square
// and sink into a bin; and Apple's share count as a street of towers, one per 10-K from 2012 to 2026, adjusted for its two
// splits (SEC EDGAR). Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./mosaico.css";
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
    <AbsoluteFill className="cm">
      <div className="world">{world}</div>
      <div className="haze" style={{ background: [top, bottom, warm].join(", ") }} />
      <svg className="grain" width="100%" height="100%">
        <filter id="mo-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={Math.floor(film * 12) % 50} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.4  0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0.10 0" /></filter>
        <rect width="100%" height="100%" filter="url(#mo-grain)" />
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





// ---------------------------------------------------------------- the mosaic, the bin and the towers

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const tone = (h: string, f: number) => {
  const [r, g, b] = hex(h).map((v) => Math.round(f >= 1 ? v + (255 - v) * (f - 1) : v * f));
  return `rgb(${r},${g},${b})`;
};
export const paint = (h: string) => ({ top: tone(h, 1.35), front: `linear-gradient(180deg, ${tone(h, 1.05)}, ${tone(h, 0.82)})`, side: tone(h, 0.68) });

export const CELL = 62, BLK = 52, GRID = 10;
const SHARE = paint("#3c5a86");
const MINE = paint(AMBER);
/** Where block i (0..99) stands, centred on (0, 0). */
export const cellAt = (i: number) => ({ x: ((i % GRID) - GRID / 2) * CELL + (CELL - BLK) / 2, y: (Math.floor(i / GRID) - GRID / 2) * CELL + (CELL - BLK) / 2 });
/** The company: a plinth and a hundred blocks. `mine` is amber; the blocks in `out` rise by `lift` (0 → 1) towards (bx, by) and sink there. */
export const Mosaic: React.FC<{ mine?: number; out?: number[]; lift?: number; bx?: number; by?: number; glow?: number; show?: number }> = ({
  mine = -1, out = [], lift = 0, bx = 520, by = 0, glow = 0, show = 100,
}) => {
  const half = (GRID * CELL) / 2;
  return (
    <>
      <Box x={-half - 24} y={-half - 24} w={GRID * CELL + 48} d={GRID * CELL + 48} h={14} faces={{ top: "#fffdf8", front: "#d9d2c4", side: "#c9c1b2" }} />
      {Array.from({ length: GRID * GRID }, (_, i) => {
        if (i >= show) return null;
        const c = cellAt(i);
        const k = out.indexOf(i);
        const m = k < 0 ? 0 : clamp(lift * 1.25 - k * 0.025);
        if (m >= 0.999) return null;
        const arc = Math.sin(m * Math.PI) * 260;
        const isMine = i === mine;
        const h = isMine ? BLK + glow * 40 : BLK;
        return <Box key={i} x={mix(c.x, bx + ((k % 5) - 2) * 14, m)} y={mix(c.y, by + Math.floor(k / 5) * 14, m)} z={14 + arc - m * m * 80}
          w={BLK} d={BLK} h={h} faces={isMine ? MINE : SHARE} opacity={1 - Math.max(0, m - 0.85) / 0.15} />;
      })}
    </>
  );
};
/** The bin where the blocks bought back go: an open box. */
export const Bin: React.FC<{ x: number; y?: number; opacity?: number }> = ({ x, y = 0, opacity = 1 }) => (
  <>
    <Box x={x - 110} y={y - 110} w={220} d={220} h={8} faces={{ top: "#3d382f", front: "#17140f", side: "#2a2620" }} opacity={opacity} />
    <Box x={x - 110} y={y + 100} w={220} d={10} h={70} faces={{ top: "#17140f", front: "#17140f", side: "#2a2620" }} opacity={opacity} />
    <Box x={x - 110} y={y - 110} w={10} d={220} h={70} faces={{ top: "#17140f", front: "#17140f", side: "#2a2620" }} opacity={opacity} />
    <Box x={x + 100} y={y - 110} w={10} d={220} h={70} faces={{ top: "#17140f", front: "#17140f", side: "#2a2620" }} opacity={opacity} />
  </>
);

/** Apple's shares outstanding on the cover of each 10-K, adjusted for the 7:1 (2014) and 4:1 (2020) splits, in billions (SEC EDGAR). */
export const SHARES: [number, number][] = [
  [2012, 26.339], [2013, 25.193], [2014, 23.459], [2015, 22.301], [2016, 21.329], [2017, 20.537], [2018, 18.982], [2019, 17.773],
  [2020, 17.002], [2021, 16.406], [2022, 15.908], [2023, 15.553], [2024, 15.116], [2025, 14.776], [2026, 14.532],
];
export const SPX = 22; // px per billion shares
export const TWW = 70, STEP = 92;
export const towerX = (i: number) => (i - (SHARES.length - 1) / 2) * STEP;
/** The street of towers; tower i rises with `rise` (0 → 1, in order), the first and last can be lit. */
export const Towers: React.FC<{ rise?: number; hot?: number[]; dim?: boolean }> = ({ rise = 1, hot = [0, SHARES.length - 1], dim = false }) => (
  <>
    {SHARES.map(([, v], i) => {
      const p = ease(clamp(rise * 1.6 - i * 0.04));
      const lit = hot.includes(i);
      return <Box key={i} x={towerX(i) - TWW / 2} y={-TWW / 2} w={TWW} d={TWW} h={v * SPX * p}
        faces={lit ? (i === 0 ? paint("#7a7264") : paint(AMBER)) : paint(dim ? "#cfc6b4" : "#3c5a86")} />;
    })}
  </>
);
/** Two plain towers from 0, for comparisons (heights in px). */
export const Pillar: React.FC<{ x: number; h: number; color?: string; w?: number; opacity?: number }> = ({ x, h, color = "#3c5a86", w = 130, opacity = 1 }) => (
  <Box x={x - w / 2} y={-w / 2} w={w} d={w} h={h} faces={paint(color)} opacity={opacity} />
);
