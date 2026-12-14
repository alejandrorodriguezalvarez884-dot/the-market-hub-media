// "La presa": the look of the Aprende reel on the lock-up (2026-12-14). Its machinery (World and its camera, Box, Bill,
// Frame, Head, Card, Src, between/glide/prog, Sign) comes from "La nave" (reels/2026-11-11-neoclouds) by way of "El barril"
// (reels/2026-12-11-petroleo-coste-e-ingreso), on the warm paper of the Aprende line. Its own world: a dam on the paper
// floor. Behind it, the shares that cannot be sold yet, as a reservoir of cubes; in front, the shares that trade, as a
// channel of amber cubes; gates in the wall, one per release date. In the scenes on Anthropic one cube is 100 million
// shares (FinanceFeeds, from the prospectus and S&P Global): 124.6 cubes behind, 12.2 in front, 3.03 through the gate on
// 15 December. In the example one cube is one share of a made-up company. Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./presa.css";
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
export const NEW = { top: "#ffe9bd", front: "linear-gradient(180deg, #ffcf6b, #e89a10)", side: "#b97400" };
export const LOCK = { top: "#9fb6d4", front: "linear-gradient(180deg, #5b7aa6, #3c5a86)", side: "#2d466c" };
export const BUY = { top: "#9fe3c2", front: "linear-gradient(180deg, #2fb57a, #13804f)", side: "#0c5e39" };
export const WALL = { top: "#f3ead8", front: "linear-gradient(180deg, #d9cdb4, #b9ab90)", side: "#a89a7f" };

export const Ground: React.FC<{ cx?: number; cy?: number }> = ({ cx = 0, cy = 0 }) => <Floor cx={cx} cy={cy} w={4400} d={3600} />;

// ---------------------------------------------------------------- the cubes, the wall and its gates

const grid = (cell: number) =>
  `repeating-linear-gradient(0deg, rgba(23,20,15,0.28) 0 2px, transparent 2px ${cell}px), repeating-linear-gradient(90deg, rgba(23,20,15,0.28) 0 2px, transparent 2px ${cell}px)`;

/** Cubes [from, to) laid in rows of `cols` from (x0, y0): rows go toward the viewer (dir 1) or away from it (dir -1).
 * One box per row, its top drawn as a grid of cells, so a fraction of a cube is a narrower box. */
export const Cubes: React.FC<{ from?: number; to: number; cols: number; cell: number; x0: number; y0: number; dir?: 1 | -1; h: number; faces: typeof AMB; grow?: number; opacity?: number }> = ({
  from = 0, to, cols, cell, x0, y0, dir = 1, h, faces, grow = 1, opacity = 1,
}) => {
  const out: React.ReactNode[] = [];
  if (to <= from || grow <= 0) return null;
  for (let r = Math.floor(from / cols); r * cols < to; r++) {
    const a = Math.max(from, r * cols), b = Math.min(to, (r + 1) * cols);
    if (b <= a) continue;
    const y = dir === 1 ? y0 + r * cell : y0 - (r + 1) * cell;
    out.push(<Box key={r} x={x0 + (a - r * cols) * cell + 3} y={y + 3} w={(b - a) * cell - 6} d={cell - 6} h={h * ease(grow)} opacity={opacity}
      faces={{ ...faces, top: `${grid(cell)}, ${faces.top}` }} />);
  }
  return <>{out}</>;
};

/** The dam: a wall across x, with `gates` cut in its front, each lit amber as its `open` goes from 0 to 1. */
export const Dam: React.FC<{ w: number; h?: number; gates: { label: string; open?: number }[] }> = ({ w, h = 190, gates }) => (
  <Box x={-w / 2} y={-46} w={w} d={46} h={h} faces={WALL}
    front={
      <div className="gates">
        {gates.map((g, i) => {
          const o = ease(clamp(g.open ?? 0));
          return (
            <div key={i} className="gate" style={{ background: `linear-gradient(180deg, rgba(224,138,0,${(o * 0.95).toFixed(3)}), rgba(201,122,0,${(o * 0.95).toFixed(3)})), #3c5a86` }}>
              <span>{g.label}</span>
            </div>
          );
        })}
      </div>
    } />
);

// ---------------------------------------------------------------- the two worlds

/** Anthropic, one cube = 100 million shares (FinanceFeeds, 13 Dec 2026): 13,680 M in all, 1,220 M trading freely,
 * 303 M released on 15 Dec, then 303 M (5 Jan), 353 M (19 Jan) and 353 M (2 Feb). */
export const ANT = { total: 136.8, free: 12.2, tranches: [3.03, 3.03, 3.53, 3.53], buy: 1.04 };
export const GATES = ["15 dic", "5 ene", "19 ene", "2 feb"];
const C = 60, COLS = 20, X0 = -600;

export const AntWorld: React.FC<{ rel?: number; open?: number[]; buy?: number; tags?: number; fresh?: number }> = ({ rel = 0, open = [], buy = 0, tags = 1, fresh = 1 }) => {
  const locked = ANT.total - ANT.free;
  return (
    <>
      <Ground />
      <Cubes to={locked - rel} cols={COLS} cell={C} x0={X0} y0={-60} dir={-1} h={90} faces={LOCK} />
      <Dam w={1320} h={130} gates={GATES.map((label, i) => ({ label, open: open[i] ?? 0 }))} />
      <Cubes to={ANT.free} cols={COLS} cell={C} x0={X0} y0={150} h={56} faces={AMB} />
      <Cubes from={ANT.free} to={ANT.free + rel} cols={COLS} cell={C} x0={X0} y0={150} h={56} faces={fresh ? NEW : AMB} />
      <Cubes to={ANT.buy} cols={COLS} cell={C} x0={240} y0={330} h={60 * ease(clamp(buy))} faces={BUY} grow={buy} />
      {buy > 0 && <Bill x={270} y={360} z={100} scale={1.3} opacity={clamp(buy * 2)}><span className="zt buy">Compra del índice</span></Bill>}
      {tags > 0 && <Bill x={0} y={-470} z={80} scale={1.5} opacity={clamp(tags)}><span className="zt lock">Bloqueadas</span></Bill>}
      {tags > 0 && <Bill x={-240} y={300} z={20} scale={1.5} opacity={clamp(tags)}><span className="zt amb">En circulación</span></Bill>}
    </>
  );
};

/** The example: a made-up company of 100 shares, one cube each; 20 trade, 80 wait behind the dam. */
export const ExWorld: React.FC<{ rel?: number; open?: number; tags?: number }> = ({ rel = 0, open = 0, tags = 1 }) => (
  <>
    <Ground />
    <Cubes to={80 - rel} cols={10} cell={80} x0={-400} y0={-60} dir={-1} h={100} faces={LOCK} />
    <Dam w={900} h={130} gates={[{ label: "", open }]} />
    <Cubes to={20} cols={10} cell={80} x0={-400} y0={150} h={70} faces={AMB} />
    <Cubes from={20} to={20 + rel} cols={10} cell={80} x0={-400} y0={150} h={70} faces={NEW} />
    {tags > 0 && <Bill x={0} y={-720} z={90} scale={1.5} opacity={clamp(tags)}><span className="zt lock">{es(Math.round(80 - rel))} bloqueadas</span></Bill>}
    {tags > 0 && <Bill x={0} y={150 + 80 * 4 + 40} z={20} scale={1.5} opacity={clamp(tags)}><span className="zt amb">{es(Math.round(20 + rel))} en circulación</span></Bill>}
  </>
);
