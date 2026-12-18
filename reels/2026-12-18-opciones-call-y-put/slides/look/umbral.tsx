// "El umbral": the look of the Aprende reel on options, call and put (2026-12-18). Its machinery (World and its camera,
// Box, Bill, Frame, Head, Card, Src, between/glide/prog, Sign) comes from "La nave" (reels/2026-11-11-neoclouds) by way of
// "La ola" (reels/2026-12-16-beta), on the warm paper of the Aprende line. Its own world: a price post standing on the
// floor with a tick for every unit of price, an amber glass plate at the agreed price (the strike, the threshold), a dark
// ring that slides up and down the post with the price, and two towers beside it: the call's (green), which stands from
// the plate up to the ring when the price is above, and the put's (red), from the ring up to the plate when it is below.
// The tickets are cards standing on the floor. In the example the prices are made up; with Nvidia they are today's
// (Yahoo Finance, 18:07 in Spain). The volume towers are the SPY's real ones. Everything moves from the frame.
// 15 December. In the example one cube is one share of a made-up company. Everything moves from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./umbral.css";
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



// ---------------------------------------------------------------- the threshold

export const POST = { top: "#f3ead8", front: "linear-gradient(180deg, #e9dfca, #cdbfa4)", side: "#b5a68a" };
const INKB = { top: "#4a443a", front: "linear-gradient(180deg, #3d382f, #17140f)", side: "#0f0d0a" };
const GREEN = { top: "#bfe8a0", front: "linear-gradient(180deg, #3cc58b, #13a067)", side: "#0c7a4d" };
const RED = { top: "#ffc9c2", front: "linear-gradient(180deg, #ef6a55, #d6402f)", side: "#a52a1d" };
const GLASS = { top: "rgba(255,200,92,0.55)", front: "rgba(224,138,0,0.75)", side: "rgba(201,122,0,0.8)" };
export const GREY = { top: "#e6dccb", front: "linear-gradient(180deg, #cfc3ad, #b3a68e)", side: "#9c8f77" };
export const AMB = { top: "#ffe0a3", front: "linear-gradient(180deg, #f2a92c, #c97a00)", side: "#9c5f00" };

export type Scale = { lo: number; hi: number; px: number; step: number; big: number; unit?: string };
export const Z0 = 30;
export const level = (s: Scale, p: number) => Z0 + (p - s.lo) * s.px;

/** The price post: a pale pillar with a tick every `step` and a long one every `big`, labelled on the long ones. */
export const Post: React.FC<{ s: Scale }> = ({ s }) => {
  const h = level(s, s.hi);
  const ticks: React.ReactNode[] = [];
  const labels: React.ReactNode[] = [];
  for (let p = s.lo; p <= s.hi + 1e-9; p += s.step) {
    const big = Math.abs(Math.round((p - s.lo) / s.step) % Math.round(s.big / s.step)) === 0;
    ticks.push(<i key={p} style={{ top: h - level(s, p) - 1.5, width: big ? "100%" : "45%", height: 3, background: "rgba(23,20,15,0.55)" }} />);
    if (big) labels.push(<Bill key={`l${p}`} x={-70} y={0} z={level(s, p) - 12} scale={0.9}><span className="tickl">{es(p)}{s.unit ?? ""}</span></Bill>);
  }
  return (
    <>
      <Box x={-22} y={-22} w={44} d={44} h={h} faces={POST} front={<div className="ticks">{ticks}</div>} />
      {labels}
    </>
  );
};

/** The agreed price: a thin amber glass plate across the post, with its tag. */
export const Strike: React.FC<{ s: Scale; at: number; show?: number; label?: React.ReactNode; front?: boolean }> = ({ s, at, show = 1, label, front }) => (
  <>
    <Box x={-230} y={-120} z={level(s, at) - 5} w={460} d={240} h={10} faces={GLASS} opacity={show} />
    {label && show > 0 && <Bill x={front ? -280 : -340} y={front ? 150 : -100} z={level(s, at) + 6} opacity={clamp(show)}>{label}</Bill>}
  </>
);

/** The price: a dark ring around the post at the price's level, with its figure. */
export const Ring: React.FC<{ s: Scale; at: number; label?: React.ReactNode; show?: number }> = ({ s, at, label, show = 1 }) => (
  <>
    <Box x={-60} y={-60} z={level(s, at) - 14} w={120} d={120} h={28} faces={INKB} opacity={show} />
    {label && show > 0 && <Bill x={-150} y={60} z={level(s, at) + 24} opacity={clamp(show)} anchor="middle">{label}</Bill>}
  </>
);

/** The payoff towers beside the post: the call's (right) and the put's (left), each as tall as what the option is worth. */
export const Payoff: React.FC<{ s: Scale; strike: number; price: number; call?: number; put?: number; callLabel?: React.ReactNode; putLabel?: React.ReactNode }> = ({
  s, strike, price, call = 0, put = 0, callLabel, putLabel,
}) => {
  const ks = level(s, strike), ps = level(s, price);
  return (
    <>
      {call > 0 && price > strike && <Box x={170} y={-60} z={ks} w={120} d={120} h={(ps - ks) * call} faces={GREEN} />}
      {call > 0 && callLabel && <Bill x={230} y={60} z={Math.max(ps, ks) + 20} opacity={clamp(call)}>{callLabel}</Bill>}
      {put > 0 && price < strike && <Box x={-290} y={-60} z={ps} w={120} d={120} h={(ks - ps) * put} faces={RED} />}
      {put > 0 && putLabel && <Bill x={-230} y={60} z={Math.max(ps, ks) + 20} opacity={clamp(put)}>{putLabel}</Bill>}
    </>
  );
};

/** A ticket standing on the floor: a white card with a coloured band (call green, put red). */
export const Ticket: React.FC<{ x: number; y: number; kind: "call" | "put"; show?: number; children: React.ReactNode }> = ({ x, y, kind, show = 1, children }) => (
  <Bill x={x} y={y} z={0} opacity={clamp(show)} scale={0.6 + 0.4 * ease(show)}>
    <div className={`ticket ${kind}`}><span className="band">{kind === "call" ? "CALL" : "PUT"}</span>{children}</div>
  </Bill>
);

/** A tower standing on the floor (the volume scene). */
export const Tower: React.FC<{ x: number; y: number; h: number; faces: typeof GREY; label?: React.ReactNode; w?: number }> = ({ x, y, h, faces, label, w = 110 }) => (
  <>
    <Box x={x - w / 2} y={y - w / 2} w={w} d={w} h={h} faces={faces} />
    {label && <Bill x={x} y={y + w / 2 + 10} z={h + 16}>{label}</Bill>}
  </>
);
