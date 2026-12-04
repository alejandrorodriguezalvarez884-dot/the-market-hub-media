// "El barrio": the look of the Aprende reel on nonfarm payrolls (2026-12-04). Its machinery (World and its camera, Box,
// Bill, Frame, Head, Card, Src, between/glide/prog, Sign) comes from "La nave" (reels/2026-11-11-neoclouds) by way of
// "La báscula" (reels/2026-12-02-como-se-calcula-un-indice), on the warm paper of the Aprende line. Its own world: a
// paper town with the two halves of the jobs report - offices whose windows light up (the establishment survey, the
// payrolls) and houses (the household survey, the unemployment rate); a made-up village of a hundred people (marked
// "Ejemplo"); the household survey's November changes as three towers; and the last twelve monthly payroll changes
// standing in a row (FRED, PAYEMS, BLS data). Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./barrio.css";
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



// ---------------------------------------------------------------- the stones

export const STONE = { top: "#d9d0bf", front: "linear-gradient(180deg, #4a443a, #2c2821)", side: "#221f1a" };
export const AMB = { top: "#ffd58a", front: "linear-gradient(180deg, #f2a92c, #c97a00)", side: "#9c5f00" };
export const RED = { top: "#f4a194", front: "linear-gradient(180deg, #e0604c, #b33222)", side: "#8a2418" };
export const GRN = { top: "#9fe3c2", front: "linear-gradient(180deg, #2fb57a, #13804f)", side: "#0c5e39" };
export const PALE = { top: "#e6dcc8", front: "linear-gradient(180deg, #cfc3ab, #b9ab90)", side: "#a89a7f" };
const WALL = { top: "#f6efe1", front: "linear-gradient(180deg, #efe4cf, #d9cbb0)", side: "#c8b896" };

export const Ground: React.FC<{ cx?: number; cy?: number }> = ({ cx = 0, cy = 0 }) => <Floor cx={cx} cy={cy} w={4400} d={3600} />;

// ---------------------------------------------------------------- the town: offices and houses

export const OX = -480, HX = 480; // centres of the offices and of the houses

const OFFICES: [number, number, number][] = [[-130, -150, 330], [20, -150, 250], [-130, 0, 220], [20, 0, 380], [-130, 150, 280], [20, 150, 200]];
/** The offices (the establishment survey). `lit` 0..1 lights their windows in amber, a wave from the first to the last. */
export const Offices: React.FC<{ lit?: number; dim?: number }> = ({ lit = 0, dim = 1 }) => (
  <>
    <div className="face" style={{ left: OX - 260, top: -300, width: 520, height: 600, background: "rgba(23,20,15,0.07)", filter: "blur(18px)" }} />
    {OFFICES.map(([x, y, h], i) => {
      const on = ease(clamp(lit * (OFFICES.length + 1) - i));
      const win = on > 0.02 ? `rgba(255,200,92,${(0.35 + 0.65 * on).toFixed(3)})` : "rgba(255,240,210,0.18)";
      const front = `repeating-linear-gradient(90deg, transparent 0 14px, ${win} 14px 30px, transparent 30px 40px), linear-gradient(180deg, #4a443a, #2c2821)`;
      const mask = `repeating-linear-gradient(0deg, #2c2821 0 18px, transparent 18px 40px)`;
      return <Box key={i} x={OX + x} y={y - 55} w={110} d={110} h={h} faces={{ ...STONE, front: `${mask}, ${front}` }} opacity={dim} />;
    })}
  </>
);

const HOUSES: [number, number][] = [[-150, -150], [0, -150], [150, -150], [-150, 0], [0, 0], [150, 0], [-150, 150], [0, 150], [150, 150]];
/** The houses (the household survey). `lit` 0..1 turns their roofs amber, one by one. */
export const Houses: React.FC<{ lit?: number; dim?: number }> = ({ lit = 0, dim = 1 }) => (
  <>
    <div className="face" style={{ left: HX - 260, top: -260, width: 520, height: 520, background: "rgba(23,20,15,0.07)", filter: "blur(18px)" }} />
    {HOUSES.map(([x, y], i) => {
      const on = ease(clamp(lit * (HOUSES.length + 1) - i));
      return (
        <React.Fragment key={i}>
          <Box x={HX + x - 45} y={y - 45} w={90} d={90} h={70} faces={WALL} opacity={dim} />
          <Box x={HX + x - 52} y={y - 52} z={70} w={104} d={104} h={26} faces={on > 0.5 ? AMB : STONE} opacity={dim} />
        </React.Fragment>
      );
    })}
  </>
);

// ---------------------------------------------------------------- the village (the example)

const PEG = 30, GAP = 50;
/** A hundred people who want to work, in a 10 x 10 square: 95 working (ink), 5 looking (amber). `look` 0..1 brings in the
 * amber; `leave` 0..1 walks two of the five out of the square, and they turn pale: they no longer count. */
export const Village: React.FC<{ look?: number; leave?: number; grow?: number }> = ({ look = 1, leave = 0, grow = 1 }) => {
  const l = glide(leave);
  return (
    <>
      <div className="face" style={{ left: -5.5 * GAP, top: -5.5 * GAP, width: 11 * GAP, height: 11 * GAP, background: "rgba(23,20,15,0.06)", border: "2px dashed rgba(23,20,15,0.25)", borderRadius: 12 }} />
      {Array.from({ length: 100 }, (_, i) => {
        const r = Math.floor(i / 10), c = i % 10;
        const searching = i >= 95;
        const out = i >= 98 ? l : 0;
        const x = -4.5 * GAP + c * GAP + out * (i === 98 ? -30 : 30), y = -4.5 * GAP + r * GAP + out * 170;
        const k = ease(clamp(grow * 12 - r));
        const faces = searching && look > 0.5 ? (out > 0.5 ? PALE : AMB) : STONE;
        return <Box key={i} x={x - PEG / 2} y={y - PEG / 2} w={PEG} d={PEG} h={(searching ? 46 : 40) * k} faces={faces} />;
      })}
    </>
  );
};

// ---------------------------------------------------------------- the household survey in November

/** November against October, thousands, household survey (FRED: UNEMPLOY, CE16OV, CLF16OV; BLS data). */
export const HH: { key: string; label: string; v: number }[] = [
  { key: "parados", label: "Parados", v: -200 },
  { key: "trabajando", label: "Ocupados", v: 22 },
  { key: "activa", label: "Activos", v: -178 },
];
export const HK = 1.6;
export const HHX = (i: number) => (i - 1) * 260;
export const Household: React.FC<{ grow?: number[] }> = ({ grow = [1, 1, 1] }) => (
  <>
    {HH.map((b, i) => {
      const h = Math.abs(b.v) * HK * ease(clamp(grow[i] ?? 1));
      return (
        <React.Fragment key={b.key}>
          <Box x={HHX(i) - 70} y={-70} w={140} d={140} h={Math.max(h, 2)} faces={b.v < 0 ? RED : GRN} />
          {h > 4 && <Bill x={HHX(i)} y={0} z={h + 18}><span className={`val ${b.v < 0 ? "r" : "g"}`}>{b.v > 0 ? "+" : "−"}{es(Math.abs(b.v) * 1000)}</span></Bill>}
          <Bill x={HHX(i)} y={180} z={0}><span className="zt soft">{b.label}</span></Bill>
        </React.Fragment>
      );
    })}
  </>
);

// ---------------------------------------------------------------- twelve months of payrolls

/** The monthly change of nonfarm payrolls, thousands, December 2025 to November 2026 (FRED, PAYEMS, as revised on
 * 4 Dec 2026). September was first published as +60 and October as +165 (BLS). */
export const MONTHS: [string, number][] = [["Dic", -17], ["Ene", 160], ["Feb", -156], ["Mar", 214], ["Abr", 148], ["May", 63], ["Jun", 31], ["Jul", -10], ["Ago", 186], ["Sep", 3], ["Oct", 144], ["Nov", -6]];
const MS = 80, MB = 56;
export const MK = 1.5;
export const MX = (i: number) => -(MONTHS.length * MS) / 2 + i * MS + MS / 2;
/** `grow` raises them left to right; `hi` lights some in amber; `was` overrides a month's value (the first estimate). */
export const Months: React.FC<{ grow?: number; hi?: string[]; was?: Record<string, number>; labels?: boolean; vals?: string[] }> = ({ grow = 1, hi, was = {}, labels = true, vals = [] }) => (
  <>
    <div className="face" style={{ left: MX(0) - MS, top: -90, width: MONTHS.length * MS + MS, height: 180, background: "rgba(23,20,15,0.07)", filter: "blur(14px)" }} />
    {MONTHS.map(([m, v0], i) => {
      const v = was[m] ?? v0;
      const k = ease(clamp(grow * MONTHS.length * 1.1 - i));
      const h = Math.max(Math.abs(v) * MK * k, 3);
      const faces = hi?.includes(m) ? AMB : v < 0 ? RED : GRN;
      return (
        <React.Fragment key={m}>
          <Box x={MX(i) - MB / 2} y={-MB / 2} w={MB} d={MB} h={h} faces={faces} opacity={hi && !hi.includes(m) ? 0.55 : 1} />
          {labels && <Bill x={MX(i)} y={MB / 2 + 70} z={0}><span className="mlab">{m}</span></Bill>}
          {vals.includes(m) && <Bill x={MX(i)} y={0} z={h + 14}><span className={`val ${hi?.includes(m) ? "y" : v < 0 ? "r" : "g"}`}>{v > 0 ? "+" : v < 0 ? "−" : ""}{es(Math.abs(v) * 1000)}</span></Bill>}
        </React.Fragment>
      );
    })}
  </>
);
