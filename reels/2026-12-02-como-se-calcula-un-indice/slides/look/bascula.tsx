// "La báscula": the look of the Aprende reel on how an index is calculated (2026-12-02). Its machinery (World and its
// camera, Box, Bill, Frame, Head, Card, Src, between/glide/prog, Sign) comes from "La nave" (reels/2026-11-11-neoclouds)
// by way of "La foto" (reels/2026-11-30-entrar-en-un-indice), on the warm paper of the Aprende line. Its own world: a
// balance beam on a stone fulcrum that weighs two made-up companies (marked "Ejemplo") first by size and then by the
// price of one share; the thirty prices of the Dow standing in a row (Yahoo Finance, closes of 1 Dec 2026); the same
// row as today's points, what each stock adds to or takes from the Dow; and two scale platforms, Dow and S&P 500, with
// the real weights of four companies. Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./bascula.css";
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
const RISER = { top: "#e6dcc8", front: "linear-gradient(180deg, #cfc3ab, #b9ab90)", side: "#a89a7f" };
const WOOD = { top: "#c99a5b", front: "linear-gradient(180deg, #a87a3f, #7d5826)", side: "#6a4a1f" };

export const Ground: React.FC<{ cx?: number; cy?: number }> = ({ cx = 0, cy = 0 }) => <Floor cx={cx} cy={cy} w={4200} d={3400} />;

// ---------------------------------------------------------------- the balance (the example)

/** The made-up pair: a big company with cheap shares and a small one with dear shares. */
export const BIG = { value: 1000, price: 80 }, SMALL = { value: 200, price: 800 };
const ARM = 380, FH = 150;
/** The balance: `mode` 0 weighs by size (what the whole company is worth), 1 by the price of one share. `show` raises it. */
export const Balance: React.FC<{ mode?: number; show?: number; tags?: boolean }> = ({ mode = 0, show = 1, tags = true }) => {
  const m = glide(mode);
  const hl = mix(BIG.value * 0.3, BIG.price * 0.375, m) * ease(show);
  const hr = mix(SMALL.value * 0.3, SMALL.price * 0.375, m) * ease(show);
  const tilt = clamp((hl - hr) / 240, -1, 1) * 9 * ease(show); // degrees; positive: the left goes down
  const rad = (tilt * Math.PI) / 180;
  const zl = FH + 20 - Math.sin(rad) * ARM, zr = FH + 20 + Math.sin(rad) * ARM;
  return (
    <>
      <div className="face" style={{ left: -260, top: -120, width: 520, height: 240, background: "rgba(23,20,15,0.08)", filter: "blur(16px)" }} />
      <Box x={-40} y={-40} w={80} d={80} h={FH} faces={STONE} />
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translateZ(${FH}px) rotateY(${(-tilt).toFixed(3)}deg)` }}>
        <Box x={-ARM - 90} y={-45} w={2 * ARM + 180} d={90} h={20} faces={WOOD} />
        <Box x={-ARM - 70} y={-70} z={20} w={140} d={140} h={hl} faces={STONE} />
        <Box x={ARM - 70} y={-70} z={20} w={140} d={140} h={hr} faces={AMB} />
      </div>
      {tags && <Bill x={-ARM * Math.cos(rad)} y={0} z={zl + hl + 22}><span className="zt soft">Grande</span></Bill>}
      {tags && <Bill x={ARM * Math.cos(rad)} y={0} z={zr + hr + 22}><span className="zt amb">Pequeña</span></Bill>}
    </>
  );
};

// ---------------------------------------------------------------- the Dow, thirty prices

/** The Dow's thirty stocks by price: [ticker, close on 1 Dec 2026 in $, points it adds to the Dow at 18:07 in Spain on
 * 2 Dec ((price - close) / 0.16824816528350)]. Yahoo Finance. */
export const DOW: [string, number, number][] = [["GS", 849.02, 7.9], ["CAT", 590.01, 28.6], ["MSFT", 475.46, -21.2], ["AMGN", 466.63, 110.6], ["V", 424.97, 41.7], ["TRV", 400.06, 32.2], ["SHW", 355.83, 21.0], ["HD", 355.28, 10.3], ["AAPL", 351.19, -1.0], ["UNH", 350.6, 39.9], ["JPM", 324.11, 12.9], ["AXP", 314.51, 40.6], ["GOOGL", 299.98, -42.9], ["MCD", 271.82, 28.7], ["JNJ", 265.81, 21.6], ["AMZN", 262.48, 0.1], ["IBM", 246.54, 23.0], ["HON", 233.86, -2.6], ["CVX", 213.61, 19.1], ["CRM", 194.49, -8.1], ["MMM", 190.81, 2.7], ["BA", 173.57, 5.2], ["PG", 172.02, 11.1], ["NVDA", 156.67, -29.2], ["MRK", 141.1, 21.0], ["DIS", 130.98, -4.7], ["WMT", 127.35, 4.5], ["CSCO", 101.68, -1.7], ["KO", 93.98, 8.7], ["NKE", 35.36, 1.7]];
const SLOT = 52, BAR = 40;
export const RX = (i: number) => -(DOW.length * SLOT) / 2 + i * SLOT + SLOT / 2;
export const PK = 0.5; // px per $
export const QK = 3.4; // px per point
export const iOf = (tk: string) => DOW.findIndex((d) => d[0] === tk);

/** The row of thirty. `as` 0: heights are the prices; 1: heights are today's points (green adds, red takes). `hi`
 * lights some in amber (price mode); `grow` raises them left to right; `dim` fades the rest when `hi` is given. */
export const Row: React.FC<{ as?: number; grow?: number; hi?: string[]; dim?: number }> = ({ as = 0, grow = 1, hi, dim = 0.45 }) => {
  const a = glide(as);
  return (
    <>
      <div className="face" style={{ left: RX(0) - SLOT, top: -80, width: DOW.length * SLOT + SLOT, height: 160, background: "rgba(23,20,15,0.08)", filter: "blur(14px)" }} />
      {DOW.map(([tk, p, q], i) => {
        const k = ease(clamp(grow * DOW.length * 1.1 - i));
        const h = mix(p * PK, Math.abs(q) * QK, a) * k;
        const lit = hi ? hi.includes(tk) : false;
        const faces = a > 0.5 ? (q < 0 ? RED : GRN) : lit ? AMB : STONE;
        const op = hi && !lit ? mix(1, dim, a > 0.5 ? 0 : 1) : 1;
        return <Box key={tk} x={RX(i) - BAR / 2} y={-BAR / 2} w={BAR} d={BAR} h={Math.max(h, 2)} faces={faces} opacity={op} />;
      })}
    </>
  );
};

// ---------------------------------------------------------------- the two platforms

/** The weight of four companies in each index, in %: in the Dow, its price over the sum of the thirty closes of 1 Dec
 * (8,569.78 $; Yahoo Finance); in the S&P 500, the weight in State Street's SPY fund on 1 Dec 2026. */
export const PLAT: { tk: string; logo?: string; name: string; dow: number; spx: number }[] = [
  { tk: "GS", name: "Goldman", dow: 9.91, spx: 0.38 },
  { tk: "MSFT", logo: "microsoft", name: "Microsoft", dow: 5.55, spx: 5.52 },
  { tk: "AAPL", logo: "apple", name: "Apple", dow: 4.1, spx: 8.01 },
  { tk: "NVDA", logo: "nvidia", name: "Nvidia", dow: 1.83, spx: 5.92 },
];
export const PX = 470, WK = 40; // platform centre offset; px per % point
const PS = 150, PB = 104;
const px = (side: -1 | 1, i: number) => side * PX - (PLAT.length * PS) / 2 + i * PS + PS / 2;

export const Platform: React.FC<{ side: -1 | 1; grow?: number; hi?: string[]; tags?: boolean }> = ({ side, grow = 1, hi, tags = true }) => (
  <>
    <Box x={side * PX - (PLAT.length * PS) / 2 - 30} y={-110} w={PLAT.length * PS + 60} d={220} h={24} faces={RISER} />
    {PLAT.map((c, i) => {
      const k = ease(clamp(grow * PLAT.length * 1.1 - i));
      const w = side < 0 ? c.dow : c.spx;
      const lit = hi ? hi.includes(c.tk) : false;
      return <Box key={c.tk} x={px(side, i) - PB / 2} y={-PB / 2} z={24} w={PB} d={PB} h={w * WK * k} faces={lit ? (c.tk === "NVDA" ? AMB : STONE) : STONE} opacity={hi && !lit ? 0.4 : 1} />;
    })}
    {tags && PLAT.map((c, i) => {
      const w = side < 0 ? c.dow : c.spx;
      return (
        <Bill key={`t${c.tk}`} x={px(side, i)} y={0} z={24 + w * WK * ease(clamp(grow * 4.4 - i)) + 16}>
          <span className="zt soft">{es(w, 1)} %</span>
        </Bill>
      );
    })}
    {tags && PLAT.map((c, i) => (
      <Bill key={`n${c.tk}`} x={px(side, i)} y={PB / 2 + 120} z={0}>
        {c.logo ? <Logo name={c.logo} h={46} /> : <span className="zt">GS</span>}
      </Bill>
    ))}
  </>
);

export const NVDA_X = RX(iOf("NVDA")), AMGN_X = RX(iOf("AMGN"));
