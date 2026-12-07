// "El pozo": the look of the Aprende reel on the drawdown (2026-12-07). Its machinery (World and its camera, Box, Bill,
// Frame, Head, Card, Src, between/glide/prog, Sign) comes from "La nave" (reels/2026-11-11-neoclouds) by way of "El
// barrio" (reels/2026-12-04-nominas-no-agricolas), on the warm paper of the Aprende line. Its own world: a price path
// standing as a ridge of real closes (Yahoo Finance), with a glass wall at the height of its peak - the hole a drawdown
// leaves, that the price must fill to get back; three made-up towers of 100, 50 and 75 euros (marked "Ejemplo"); and
// the staircase of pairs, what is lost against what it takes to get back (arithmetic). Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./pozo.css";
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

// ---------------------------------------------------------------- the ridge: real closes, and the glass of the peak

/** A glass wall standing on the line y = Y, from x0 to x1, h high: the hole between the peak and the price. */
const Glass: React.FC<{ x0: number; x1: number; Y: number; h: number; opacity?: number }> = ({ x0, x1, Y, h, opacity = 1 }) => {
  if (opacity <= 0 || x1 <= x0) return null;
  return (
    <div className="face glass" style={{ left: x0, top: Y - h, width: x1 - x0, height: h, opacity, transformOrigin: "50% 100%", transform: "rotateX(-90deg)" }} />
  );
};

export type Mark = { i: number; text: React.ReactNode; tone?: "amb" | "red" | "soft" | ""; at?: number; lift?: number };
/** A price path as a ridge of closes, left to right, centred on x = 0. `grow` 0..1 raises them in order; `glass` 0..1 brings
 * in the wall at the height of the peak over every bar after it; `marks` put a tag over some bars. */
export const Ridge: React.FC<{ s: [string, number][]; step: number; k: number; grow?: number; glass?: number; marks?: Mark[]; fill?: number; peak?: number }> = ({
  s, step, k, grow = 1, glass = 0, marks = [], fill, peak,
}) => {
  const n = s.length;
  let pk = 0;
  s.forEach(([, v], i) => { if (v > s[pk][1]) pk = i; });
  if (peak !== undefined && peak >= 0) pk = peak;
  const X = (i: number) => -(n * step) / 2 + i * step + step / 2;
  const bw = step * 0.78;
  const peakH = s[pk][1] * k;
  return (
    <>
      <div className="face" style={{ left: X(0) - step * 2, top: -bw * 1.5, width: (n + 3) * step, height: bw * 3, background: "rgba(23,20,15,0.08)", filter: "blur(12px)" }} />
      <Glass x0={X(pk) - bw / 2} x1={X(n - 1) + bw / 2} Y={-bw / 2 - 1} h={peakH} opacity={glass} />
      {s.map(([, v], i) => {
        const on = ease(clamp(grow * n * 1.08 - i * 1.0, 0, 1));
        const h = Math.max(v * k * on, 2);
        const after = i > pk;
        const faces = i === pk ? AMB : after ? (fill !== undefined && i >= fill ? GRN : RED) : STONE;
        return <Box key={i} x={X(i) - bw / 2} y={-bw / 2} w={bw} d={bw} h={h} faces={faces} opacity={on > 0.01 ? 1 : 0} />;
      })}
      {glass > 0 && <div className="face" style={{ left: X(pk) - bw / 2, top: -bw / 2 - 2, width: X(n - 1) - X(pk) + bw, height: 4, background: AMBER, opacity: glass, transform: `translateZ(${peakH.toFixed(2)}px)` }} />}
      {marks.map((m, j) => (
        <Bill key={j} x={X(m.i)} y={0} z={s[m.i][1] * k * ease(clamp(grow * n * 1.08 - m.i)) + 26 + (m.lift ?? 0)} opacity={m.at === undefined ? 1 : m.at}>
          <span className={`zt ${m.tone ?? ""}`}>{m.text}</span>
        </Bill>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- the example: 100, 50 and 75 euros

export const TK = 4; // px per euro
export const TX = [-280, 0, 280];
/** Three made-up towers: 100 euros, halved to 50, and up 50 % to 75; the glass wall at 100. */
export const Towers: React.FC<{ grow?: number[]; glass?: number }> = ({ grow = [1, 1, 1], glass = 0 }) => {
  const V = [100, 50, 75];
  const F = [AMB, RED, GRN];
  const T = ["Al principio", "−50 %", "+50 %"];
  return (
    <>
      <div className="face" style={{ left: -480, top: -150, width: 960, height: 300, background: "rgba(23,20,15,0.07)", filter: "blur(16px)" }} />
      <Glass x0={TX[1] - 80} x1={TX[2] + 80} Y={-71} h={100 * TK} opacity={glass} />
      {glass > 0 && <div className="face" style={{ left: TX[0] - 80, top: -73, width: TX[2] - TX[0] + 160, height: 4, background: AMBER, opacity: glass, transform: `translateZ(${100 * TK}px)` }} />}
      {V.map((v, i) => {
        const g = ease(clamp(grow[i] ?? 1));
        if (g <= 0) return null;
        const h = v * TK * g;
        return (
          <React.Fragment key={i}>
            <Box x={TX[i] - 70} y={-70} w={140} d={140} h={h} faces={F[i]} />
            <Bill x={TX[i]} y={0} z={h + 20} opacity={g}><span className={`val ${i === 1 ? "r" : i === 2 ? "g" : "y"}`}>{v} €</span></Bill>
            <Bill x={TX[i]} y={190} z={0} opacity={g}><span className="zt soft">{T[i]}</span></Bill>
          </React.Fragment>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- the staircase: what is lost, what it takes

/** Loss L % and the rise G = L / (100 - L) that gets back to where it was (arithmetic). */
export const PAIRS: { l: number; g: string; gv: number }[] = [
  { l: 10, g: "11,1", gv: 100 / 9 },
  { l: 20, g: "25", gv: 25 },
  { l: 50, g: "100", gv: 100 },
  { l: 80, g: "400", gv: 400 },
];
export const PK = 1.05;
export const PX = (i: number) => (i - 1.5) * 290;
/** `grow[i]` raises pair i (the red loss first, then the green rise); `hi` lights one pair and dims the others. */
export const Pairs: React.FC<{ grow?: number[]; hi?: number }> = ({ grow = [1, 1, 1, 1], hi }) => (
  <>
    <div className="face" style={{ left: -560, top: -130, width: 1120, height: 260, background: "rgba(23,20,15,0.07)", filter: "blur(16px)" }} />
    {PAIRS.map((p, i) => {
      const gr = clamp(grow[i] ?? 1);
      const a = ease(clamp(gr * 2)), b = ease(clamp(gr * 2 - 1));
      if (a <= 0) return null;
      const dim = hi === undefined || hi === i ? 1 : 0.4;
      const hl = p.l * PK * a, hg = p.gv * PK * b;
      return (
        <React.Fragment key={i}>
          <Box x={PX(i) - 92} y={-45} w={84} d={90} h={hl} faces={RED} opacity={dim} />
          {b > 0 && <Box x={PX(i) + 8} y={-45} w={84} d={90} h={Math.max(hg, 2)} faces={GRN} opacity={dim} />}
          <Bill x={PX(i) - 50} y={0} z={hl + 16} opacity={a * dim}><span className="val r sm">−{p.l}</span></Bill>
          {b > 0.05 && <Bill x={PX(i) + 50} y={0} z={hg + 16} opacity={b * dim}><span className="val g sm">+{p.g}</span></Bill>}
        </React.Fragment>
      );
    })}
  </>
);
