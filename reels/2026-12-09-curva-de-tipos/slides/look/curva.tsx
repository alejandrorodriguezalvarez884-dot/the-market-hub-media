// "La carretera": the look of the Aprende reel on the yield curve (2026-12-09). Its machinery (World and its camera, Box,
// Bill, Frame, Head, Card, Src, between/glide/prog, Sign) comes from "La nave" (reels/2026-11-11-neoclouds) by way of "El
// pozo" (reels/2026-12-07-drawdown), on the warm paper of the Aprende line. Its own world: a road of terms on the paper
// floor - 3 months, 5, 10 and 30 years - with a tower at each milestone as tall as what the US Treasury pays at that term
// (Yahoo Finance today, FRED for 4 May 2023); a made-up row for the loan to a friend (marked "Ejemplo"); and the history
// of the 10-year minus the 3-month as a bridge of quarterly bars floating over the road, red where it hung under zero
// (FRED T10Y3M), with the recessions the NBER dated (FRED USREC). Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./curva.css";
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


// ---------------------------------------------------------------- the road of terms

export const TERMS = ["3 meses", "5 años", "10 años", "30 años"];
export const RX = [-390, -130, 130, 390];
export const YK = 70; // px per percentage point

/** The road: a band of darker paper along x, with a dashed centre line and a milestone under each term. */
export const Road: React.FC<{ y?: number; labels?: string[]; opacity?: number }> = ({ y = 0, labels = TERMS, opacity = 1 }) => (
  <>
    <div className="face" style={{ left: -620, top: y - 120, width: 1240, height: 240, opacity, background: "linear-gradient(180deg, #e2d7c2, #d8ccb4)", border: "1.5px solid rgba(23,20,15,0.12)" }} />
    <div className="face" style={{ left: -600, top: y + 104, width: 1200, height: 6, opacity: 0.55 * opacity, background: "repeating-linear-gradient(90deg, #17140f 0 34px, transparent 34px 64px)" }} />
    {labels.map((l, i) => (
      <div key={i} className="face" style={{ left: RX[i] - 115, top: y + 124, width: 230, height: 70, opacity }}>
        <span className="mile">{l}</span>
      </div>
    ))}
  </>
);

/** A tower at each term of the road, `vals` in %, raised one by one by `grow`; `tone` colours them; the value rides on top. */
export const Towers: React.FC<{ vals: number[]; y?: number; grow?: number[]; tone?: "amb" | "red" | "pale" | "grn"; decimals?: number; showVal?: boolean }> = ({
  vals, y = 0, grow = [1, 1, 1, 1], tone = "amb", decimals = 2, showVal = true,
}) => {
  const F = tone === "red" ? RED : tone === "pale" ? PALE : tone === "grn" ? GRN : AMB;
  return (
    <>
      {vals.map((v, i) => {
        const g = ease(clamp(grow[i] ?? 1));
        if (g <= 0) return null;
        const h = v * YK * g;
        return (
          <React.Fragment key={i}>
            <Box x={RX[i] - 70} y={y - 60} w={140} d={120} h={h} faces={F} />
            {showVal && <Bill x={RX[i]} y={y} z={h + 18} opacity={g}><span className={`val ${tone === "red" ? "r" : tone === "pale" ? "q" : tone === "grn" ? "g" : "y"}`}>{es(v * g, decimals)} %</span></Bill>}
          </React.Fragment>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- the bridge: 10 years minus 3 months, since 1998

export const BZ = 330; // height of the zero line over the floor
export const BK = 95; // px per point
/** Quarterly bars of the spread floating at BZ: up from the line when the curve rose, down under it (red) when it was
 * inverted. `grow` 0..1 builds them left to right; `marks` put tags on some quarters. */
export const Bridge: React.FC<{ s: [string, number][]; step?: number; grow?: number; marks?: { i: number; text: React.ReactNode; tone?: string; at?: number }[] }> = ({
  s, step = 9, grow = 1, marks = [],
}) => {
  const n = s.length;
  const X = (i: number) => -(n * step) / 2 + i * step + step / 2;
  const bw = step * 0.8;
  return (
    <>
      <div className="face" style={{ left: X(0) - 20, top: -40, width: n * step + 40, height: 80, background: "rgba(23,20,15,0.08)", filter: "blur(14px)" }} />
      <div className="face" style={{ left: X(0) - 10, top: -3, width: n * step + 20, height: 6, background: INK, opacity: 0.8, transform: `translateZ(${BZ}px)` }} />
      {s.map(([, v], i) => {
        const on = ease(clamp(grow * n * 1.08 - i * 1.0, 0, 1));
        if (on <= 0.01) return null;
        const h = Math.max(Math.abs(v) * BK * on, 2);
        return v >= 0
          ? <Box key={i} x={X(i) - bw / 2} y={-bw / 2} z={BZ} w={bw} d={bw * 2} h={h} faces={STONE} />
          : <Box key={i} x={X(i) - bw / 2} y={-bw / 2} z={BZ - h} w={bw} d={bw * 2} h={h} faces={RED} />;
      })}
      {marks.map((m, j) => {
        return (
          <Bill key={j} x={X(m.i)} y={30} z={BZ + 380} opacity={m.at === undefined ? 1 : m.at}>
            <span className={`zt ${m.tone ?? ""}`}>{m.text}</span>
          </Bill>
        );
      })}
    </>
  );
};
