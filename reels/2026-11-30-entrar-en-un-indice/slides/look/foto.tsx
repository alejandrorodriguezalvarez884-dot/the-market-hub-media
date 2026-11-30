// "La foto": the look of the Aprende reel on what happens when a company enters an index (2026-11-30). Its machinery
// (World and its camera, Box, Bill, Frame, Head, Card, Src, between/glide/prog, Sign) comes from "La nave"
// (reels/2026-11-11-neoclouds) by way of "La pista" (reels/2026-11-27-preapertura-y-huecos), on the warm paper of the
// Aprende line. Its own world: a group photo on a riser, the index as towers standing by size (a made-up example,
// marked "Ejemplo"), a newcomer that slides into its place and the index funds as glass crates that roll in and stack
// on it at the close; and, for the real cases, a block per session as tall as the day's close (Yahoo Finance; heights
// start at a base, written in each scene's source line). Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./foto.css";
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
        <filter id="cm-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={Math.floor(film * 12) % 50} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.4  0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0.10 0" /></filter>
        <rect width="100%" height="100%" filter="url(#cm-grain)" />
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



// ---------------------------------------------------------------- the photo

export const Ground: React.FC<{ cx?: number; cy?: number }> = ({ cx = 0, cy = 0 }) => <Floor cx={cx} cy={cy} w={4000} d={3400} />;

const STONE = { top: "#d9d0bf", front: "linear-gradient(180deg, #4a443a, #2c2821)", side: "#221f1a" };
const AMB = { top: "#ffd58a", front: "linear-gradient(180deg, #f2a92c, #c97a00)", side: "#9c5f00" };
const RED = { top: "#f4a194", front: "linear-gradient(180deg, #e0604c, #b33222)", side: "#8a2418" };
const GLASS = { top: "rgba(120,170,235,0.85)", front: "linear-gradient(180deg, rgba(70,130,215,0.92), rgba(40,90,170,0.80))", side: "rgba(30,70,140,0.85)" };
const RISER = { top: "#e6dcc8", front: "linear-gradient(180deg, #cfc3ab, #b9ab90)", side: "#a89a7f" };

/** The made-up index of the example: eight members by size, and the slot the newcomer takes (between the 3rd and 4th). */
export const GROUP = [430, 380, 330, 270, 230, 200, 170, 140];
export const NEW_H = 300;
const GW = 120, GAP = 40;
const slotX = (i: number) => -((GROUP.length + 1) * (GW + GAP)) / 2 + i * (GW + GAP);
/** x of member i once the newcomer is in (it sits at index 3). */
const posIn = (i: number) => slotX(i < 3 ? i : i + 1);
const posOut = (i: number) => slotX(i) + (GW + GAP) / 2;
export const NEW_X = slotX(3);

/** The group photo: a riser and the towers on it. `join` (0-1) makes room and slides the newcomer in from the right;
 * `crates` (0-1) rolls the funds' crates in and stacks them on it; `show` (0-1) raises the towers. */
export const Photo: React.FC<{ join?: number; crates?: number; show?: number; tags?: boolean; dimOld?: number }> = ({ join = 0, crates = 0, show = 1, tags = false, dimOld = 1 }) => {
  const j = ease(join);
  const nx = mix(NEW_X + 1500, NEW_X, j);
  return (
    <>
      <Box x={slotX(0) - 60} y={-150} w={(GROUP.length + 1) * (GW + GAP) + 80} d={300} h={24} faces={RISER} />
      {GROUP.map((h, i) => {
        const k = ease(clamp(show * GROUP.length * 1.1 - i));
        const x = mix(posOut(i), posIn(i), j);
        return <Box key={i} x={x} y={-GW / 2} z={24} w={GW} d={GW} h={h * k} faces={STONE} opacity={dimOld} />;
      })}
      {tags && GROUP.map((h, i) => (
        <Bill key={`t${i}`} x={mix(posOut(i), posIn(i), j) + GW / 2} y={0} z={24 + h + 18}><span className="zt soft">{["A", "B", "C", "D", "E", "F", "G", "H"][i]}</span></Bill>
      ))}
      {join > 0 && <Box x={nx} y={-GW / 2} z={24} w={GW} d={GW} h={NEW_H} faces={AMB} />}
      {join > 0 && <Bill x={nx + GW / 2} y={0} z={24 + NEW_H + 18 + Math.min(4, Math.floor(crates * 5)) * 44}><span className="zt amb">Nueva</span></Bill>}
      {crates > 0 && Array.from({ length: 4 }, (_, n) => {
        const p = ease(clamp(crates * 5 - n * 1.0));
        const y = mix(1400 + n * 260, -GW / 2 + 10, p);
        if (p <= 0) return null;
        return <Box key={`c${n}`} x={NEW_X + 10} y={y} z={24 + NEW_H + n * 44} w={GW - 20} d={GW - 20} h={40} faces={GLASS} opacity={clamp(p * 3)} />;
      })}
    </>
  );
};

// ---------------------------------------------------------------- the closes

export type Days = { label: string[]; close: number[]; base: number; k: number; slot: number; bar: number };

/** Anthropic (ANT), Yahoo Finance daily closes since its first session (19 Nov 2026), and the price at 18:07 in Spain
 * on Monday 30. Heights start at 70 $. */
export const ANT: Days = {
  label: ["19", "20", "23", "24", "25", "27", "30"],
  close: [97.17, 88.91, 87.64, 81.91, 82.79, 91.88, 100.9],
  base: 70, k: 13, slot: 150, bar: 100,
};
/** Tesla (TSLA), Yahoo Finance daily closes, 16 Nov to 21 Dec 2020, adjusted for the 2022 split. Heights start at 120 $. */
export const TSLA: Days = {
  label: [],
  close: [136.03, 147.2, 162.21, 166.42, 163.2, 173.95, 185.13, 191.33, 195.25, 189.2, 194.92, 189.61, 197.79, 199.68, 213.92, 216.63, 201.49, 209.02, 203.33, 213.28, 211.08, 207.59, 218.63, 231.67, 216.62],
  base: 120, k: 3.6, slot: 58, bar: 44,
};
export const DX = (s: Days, i: number) => -(s.close.length * s.slot) / 2 + i * s.slot + s.slot / 2;
export const DH = (s: Days, p: number) => (p - s.base) * s.k;

/** A block per session. `grow` raises them left to right; `hi` lights some (amber), `red` marks some, the rest fade to `dim`. */
export const Closes: React.FC<{ s: Days; grow?: number; hi?: number[]; red?: number[]; dim?: number; labels?: boolean }> = ({ s, grow = 1, hi, red = [], dim = 0.4, labels = false }) => (
  <>
    <div className="face" style={{ left: DX(s, 0) - s.slot, top: -90, width: s.close.length * s.slot + s.slot, height: 180, background: "rgba(23,20,15,0.08)", filter: "blur(14px)" }} />
    {s.close.map((p, i) => {
      const k = ease(clamp(grow * s.close.length * 1.12 - i));
      const isRed = red.includes(i), isHi = hi ? hi.includes(i) : false;
      const on = !hi || isHi || isRed;
      return <Box key={i} x={DX(s, i) - s.bar / 2} y={-s.bar / 2} w={s.bar} d={s.bar} h={DH(s, p) * k} faces={isRed ? RED : isHi ? AMB : STONE} opacity={on ? 1 : dim} />;
    })}
    {labels && s.label.map((l, i) => <Bill key={`l${i}`} x={DX(s, i)} y={s.bar / 2 + 70} z={0}><span className="zt soft">{l}</span></Bill>)}
  </>
);

/** A dashed plate at a price's height across the blocks: a level to compare with. */
export const Level: React.FC<{ s: Days; p: number; opacity?: number; tone?: "amber" | "down" | "ink" }> = ({ s, p, opacity = 1, tone = "ink" }) => {
  const c = tone === "amber" ? "rgba(224,138,0,0.9)" : tone === "down" ? "rgba(214,64,47,0.9)" : "rgba(23,20,15,0.7)";
  return (
    <div className="face" style={{ left: DX(s, 0) - s.slot / 2, top: -s.bar / 2 - 14, width: s.close.length * s.slot, height: s.bar + 28, opacity,
      transform: `translateZ(${DH(s, p).toFixed(2)}px)`, background: `repeating-linear-gradient(90deg, ${c} 0 18px, transparent 18px 30px)` }} />
  );
};
