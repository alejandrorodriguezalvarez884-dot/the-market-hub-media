// "La tarta": the look of the Aprende reel on dividends and the ex-dividend date (2026-12-25). Its machinery (World and its
// camera, Box, Bill, Frame, Head, Card, Src, between/glide/prog, Sign) comes from "La nave" (reels/2026-11-11-neoclouds) by
// way of "El barrio" (reels/2026-12-23-rotacion-sectorial), on the warm paper of the Aprende line. Its own world: a square
// cake of eight slices on a plate, one of which slides out onto a small plate of its own (the example); a price tower of
// Costco, drawn from 1,000 $ up, whose top slab of 30 $ (the special dividend) lifts off and lands in the shareholders'
// tray (Yahoo Finance closes and opens); and the four dates of the dividend standing on the floor as calendar tiles.
// Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./tarta.css";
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
        <filter id="ta-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={Math.floor(film * 12) % 50} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.4  0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0.10 0" /></filter>
        <rect width="100%" height="100%" filter="url(#ta-grain)" />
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





// ---------------------------------------------------------------- the cake, the tower and the calendar

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const tone = (h: string, f: number) => {
  const [r, g, b] = hex(h).map((v) => Math.round(f >= 1 ? v + (255 - v) * (f - 1) : v * f));
  return `rgb(${r},${g},${b})`;
};
export const paint = (h: string) => ({ top: tone(h, 1.35), front: `linear-gradient(180deg, ${tone(h, 1.05)}, ${tone(h, 0.82)})`, side: tone(h, 0.68) });

/** A slice of cake: sponge in layers with cream on top. */
const SPONGE = {
  top: "radial-gradient(circle at 50% 50%, #d6402f 0 9px, transparent 10px), #fff6e8",
  front: "linear-gradient(180deg, #fffaf0 0 16%, #e9b46a 16% 45%, #fff2dc 45% 55%, #e9b46a 55% 86%, #b87a35 86%)",
  side: "linear-gradient(180deg, #f3ead8 0 16%, #c99350 16% 45%, #eadbc0 45% 55%, #c99350 55% 86%, #9a6428 86%)",
};
export const SL = 130, SH = 110;
/** The cake: 4 x 2 slices centred on (0, 0) over a round-ish plate; slice `cut` slides out by (dx, dy) as `out` goes 0 → 1. */
export const Cake: React.FC<{ cut?: number; out?: number; dx?: number; dy?: number; grow?: number }> = ({ cut = 7, out = 0, dx = 330, dy = 160, grow = 1 }) => (
  <>
    <Box x={-SL * 2 - 50} y={-SL - 50} w={SL * 4 + 100} d={SL * 2 + 100} h={10} faces={{ top: "#ffffff", front: "#d9d2c4", side: "#c9c1b2" }} />
    {Array.from({ length: 8 }, (_, i) => {
      const cx = (i % 4) - 2, cy = Math.floor(i / 4) - 1;
      const m = i === cut ? out : 0;
      return <Box key={i} x={cx * SL + 2 + m * dx} y={cy * SL + 2 + m * dy} z={10 + Math.sin(m * Math.PI) * 60} w={SL - 4} d={SL - 4} h={SH * grow} faces={SPONGE} />;
    })}
  </>
);
/** A small plate, where the slice lands. */
export const Plate: React.FC<{ x: number; y: number; opacity?: number }> = ({ x, y, opacity = 1 }) => (
  <Box x={x - 95} y={y - 95} w={190} d={190} h={8} faces={{ top: "#ffffff", front: "#d9d2c4", side: "#c9c1b2" }} opacity={opacity} />
);

/** Costco around its special dividend (Yahoo Finance, daily bars). */
export const COST = { prev: 1097.91, open24: 1071.38, close24: 1091.71, div: 30, last: 1051.81 };
export const BASE = 1040, PX = 9, TW = 150;
export const priceH = (p: number) => (p - BASE) * PX;
/** A price tower from 1,000 $ up: grey body, with an amber slab of `slab` dollars on top that lifts off by `lift` towards (sx, sy). */
export const PriceTower: React.FC<{ x: number; price: number; slab?: number; lift?: number; sx?: number; sy?: number; color?: string; opacity?: number }> = ({
  x, price, slab = 0, lift = 0, sx = 330, sy = 0, color = "#3c5a86", opacity = 1,
}) => {
  const body = priceH(price - slab);
  const sh = slab * PX;
  const arc = Math.sin(clamp(lift) * Math.PI) * 120;
  return (
    <>
      <Box x={x - TW / 2} y={-TW / 2} w={TW} d={TW} h={body} faces={paint(color)} opacity={opacity} />
      {slab > 0 && (
        <Box x={x - TW / 2 + lift * sx} y={-TW / 2 + lift * sy} z={body * (1 - lift) + arc} w={TW} d={TW} h={sh}
          faces={paint(AMBER)} opacity={opacity} />
      )}
    </>
  );
};
/** The shareholders' tray: a low box where the slab lands. */
export const Tray: React.FC<{ x: number; y?: number; opacity?: number }> = ({ x, y = 0, opacity = 1 }) => (
  <Box x={x - 110} y={y - 110} w={220} d={220} h={16} faces={{ top: "#fffdf8", front: "#17140f", side: "#3d382f" }} opacity={opacity} />
);

/** A calendar tile standing on the floor. */
export const Tile: React.FC<{ x: number; hot?: boolean; lift?: number; day: string; month: string }> = ({ x, hot = false, lift = 1, day, month }) => (
  <>
    <Box x={x - 80} y={-80} w={160} d={160} h={30 + 150 * lift} faces={hot ? paint(AMBER) : paint("#cfc6b4")}
      front={<div className="cal"><b>{day}</b><span>{month}</span></div>} />
  </>
);
