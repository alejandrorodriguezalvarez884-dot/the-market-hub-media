// "La bóveda": the look of the A fondo reel on bitcoin and the encryption warning (2026-12-03), on the
// machinery of "La nave" (2026-11-11) and "El estrecho" (2026-12-01). The world is a vault hall at
// night in CSS 3D. Along its back wall, bitcoin's 2026: a gold pillar per week, as tall as the last
// daily close of the week (BTC-USD, Yahoo Finance, data/weekly.json; 3 Dec at 18:06 Madrid). At its
// end, the vault of bitcoin, one huge door with one lock. In front, a row of bank doors whose locks
// change colour one after another (decoration: it says nothing numeric). On the floor, today's
// towers: up out of the floor for those that rise, down into it for those that fall, as tall as
// their move today (data/series.js, 18:06 Madrid). Everything that moves is moved from the frame.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, useVideoConfig } from "remotion";
import { logoUrl, useFilmSeconds, useSay, useScene, useSeconds } from "@mh/kit";
import "./boveda.css";
import profile from "../../../../channel/instagram-profile.jpg";

export const BG = "#04060b", FG = "#f3f6fb", SOFT = "#c9d2df", DIM = "#8a96a8", ICE = "#7fe3ff", ICE2 = "#c7f4ff", AMBER = "#ffb547", UP = "#3ee6a0", DOWN = "#ff6a5e";

const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
export const clamp = (x: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
/** From 0 to 1 between `at` and `at + takes`. */
export const prog = (t: number, at: number, takes: number) => clamp((t - at) / Math.max(takes, 1e-6));
/** Arrives fast and settles, with no bounce. */
export const ease = (p: number) => OUT(clamp(p));
/** Slow at both ends: for the camera. */
export const glide = (p: number) => INOUT(clamp(p));
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const es = (n: number, decimals = 0) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: "always" as never }).replace("-", "−");
/** A number from 0 to 1 that is always the same for the same inputs. */
export const hash = (...n: number[]) => {
  let h = 2166136261;
  for (const v of n) { h ^= Math.floor(v * 1000) + 0x9e3779b9; h = Math.imul(h, 16777619); h ^= h >>> 13; }
  return ((h >>> 0) % 100000) / 100000;
};

// ---------------------------------------------------------------- the frame

/** The frame of every scene: the world behind, the haze that keeps the words readable, the grain,
 * the brand and a bar per scene. `haze` darkens the top (0 to 1) where the headline sits. */
export const Frame: React.FC<{ world?: React.ReactNode; haze?: number; low?: number; children?: React.ReactNode }> = ({ world, haze = 0.85, low = 0.94, children }) => {
  const t = useSeconds();
  const scene = useScene();
  const { width, height } = useVideoConfig();
  const film = useFilmSeconds();
  const top = `linear-gradient(180deg, rgba(4,6,11,${haze}) 0%, rgba(4,6,11,${(haze * 0.85).toFixed(3)}) 24%, rgba(4,6,11,${(haze * 0.25).toFixed(3)}) 44%, rgba(4,6,11,0) 56%)`;
  const bottom = `linear-gradient(0deg, rgba(4,6,11,${low}) 0%, rgba(4,6,11,${low}) 18%, rgba(4,6,11,${(low * 0.6).toFixed(3)}) 26%, rgba(4,6,11,0) 37%)`;
  const cold = `radial-gradient(70% 40% at ${50 + Math.sin(film * 0.3) * 6}% 72%, rgba(255,190,80,0.08), transparent 70%)`;
  return (
    <AbsoluteFill className={`mp${width > height ? " wide" : ""}`}>
      <div className="world">{world}</div>
      <div className="haze" style={{ background: [top, bottom, cold].join(", ") }} />
      <svg className="grain" width="100%" height="100%">
        <filter id="bv-grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(film * 12) % 50} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0" /></filter>
        <rect width="100%" height="100%" filter="url(#bv-grain)" />
      </svg>
      <div className="over">
        <header className="hud">
          <div className="row">
            <span>The Market Hub · <b>A fondo</b></span>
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

/** The headline block, with a kicker over it (what the scene is about). */
export const Head: React.FC<{ kick?: React.ReactNode; tone?: "amber" | "up" | "gold" | "violet"; style?: React.CSSProperties; children: React.ReactNode }> = ({ kick, tone, style, children }) => {
  const t = useSeconds();
  const p = ease(prog(t, 0, 0.6));
  return (
    <div className="head" style={style}>
      {kick && <p className={`kick${tone ? ` ${tone}` : ""}`} style={{ opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}>{kick}</p>}
      {children}
    </div>
  );
};

const LIT: Record<string, [string, string]> = { ice: [ICE, ICE2], amber: [AMBER, "#ffe2b0"], up: [UP, "#c4ffe6"], down: [DOWN, "#ffc4bd"], gold: ["#f0b53a", "#fff0c2"], violet: ["#9a6cff", "#eadcff"] };
/** The words of the headline that carry it: colour sweeps over them when their cue is said (with
 * no cue, they are lit from the first frame). */
export const Hi: React.FC<{ say?: string | number; tone?: "ice" | "amber" | "up" | "down" | "gold" | "violet"; children: React.ReactNode }> = ({ say, tone = "ice", children }) => {
  const at = useSay(say);
  const t = useSeconds();
  const p = say === undefined ? 1 : ease(prog(t, at - 0.05, 0.6));
  const [a, b] = LIT[tone];
  const edge = (p * 100).toFixed(1);
  return <span className="hi" style={{ backgroundImage: `linear-gradient(90deg, ${a} 0%, ${b} ${edge}%, ${FG} ${edge}%)` }}>{children}</span>;
};

/** A panel that rises into place when its cue is said (with no cue, it is there from the first
 * frame); `gone`, a cue at which it leaves. Give it left/top (and width) in `style`. */
export const Card: React.FC<{ say?: string | number; gone?: string | number; tone?: "key" | "ice" | "amber" | "up" | "down" | "gold" | "violet"; className?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({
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

/** A figure that counts up to `to` when its cue is said, written the Spanish way. */
export const Num: React.FC<{ to: number; from?: number; decimals?: number; prefix?: string; suffix?: string; say?: string | number; takes?: number; className?: string; style?: React.CSSProperties }> = ({
  to, from = 0, decimals = 0, prefix = "", suffix = "", say, takes = 1.2, className = "num", style,
}) => {
  const t = useSeconds();
  const at = useSay(say);
  const p = ease(prog(t, at, takes));
  return <span className={className} style={style}>{prefix}{es(mix(from, to, p), decimals)}{suffix}</span>;
};

export const Logo: React.FC<{ name: string; h?: number; style?: React.CSSProperties }> = ({ name, h = 64, style }) => (
  <span className="logo" style={{ height: h, ...style }}><Img src={logoUrl(name)} alt={name} /></span>
);

export const Src: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <p className="src" style={style}>{children}</p>;

// ---------------------------------------------------------------- the world

export type Cam = { rx: number; rz: number; x: number; y: number; z?: number; oy?: number };
const CamContext = createContext<Cam>({ rx: 60, rz: -30, x: 0, y: 0 });
export const useCam = () => useContext(CamContext);
/** A camera between two framings, `p` from 0 to 1. */
export const between = (a: Cam, b: Cam, p: number): Cam => ({
  rx: mix(a.rx, b.rx, p), rz: mix(a.rz, b.rz, p), x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), z: mix(a.z ?? 0, b.z ?? 0, p), oy: mix(a.oy ?? 0, b.oy ?? 0, p),
});

/** The camera: looks at (x, y) on the floor from `rx` degrees above (90 is straight down... and 0
 * is level), turned `rz` degrees; `z` brings it closer, `oy` moves the point looked at down the screen. */
export const World: React.FC<{ cam: Cam; children: React.ReactNode }> = ({ cam, children }) => (
  <CamContext.Provider value={cam}>
    <div className="cam" style={{ transform: `translate3d(0px, ${(cam.oy ?? 0).toFixed(2)}px, ${(cam.z ?? 0).toFixed(2)}px) rotateX(${cam.rx.toFixed(3)}deg) rotateZ(${cam.rz.toFixed(3)}deg) translate3d(${(-cam.x).toFixed(2)}px, ${(-cam.y).toFixed(2)}px, 0px)` }}>
      {children}
    </div>
  </CamContext.Provider>
);

type Faces = { top?: string; front?: string; side?: string; sideL?: string; back?: string };
/** A box standing on the floor: its corner at (x, y), raised `z`, `w` along x, `d` along y, `h`
 * tall. `faces` are CSS backgrounds; `front` and `top` may hold drawings (children). */
export const Box: React.FC<{
  x: number; y: number; z?: number; w: number; d: number; h: number; faces: Faces;
  front?: React.ReactNode; top?: React.ReactNode; glow?: string; opacity?: number; back?: boolean;
}> = ({ x, y, z = 0, w, d, h, faces, front, top, glow, opacity = 1, back = false }) => {
  if (h <= 0.01 || opacity <= 0) return null;
  const f = (n: number) => n.toFixed(2);
  const base: React.CSSProperties = { opacity };
  return (
    <>
      <div className="face" style={{ ...base, left: x, top: y, width: w, height: d, background: faces.top, transform: `translateZ(${f(z + h)}px)` }}>{top}</div>
      <div className="face" style={{ ...base, left: x, top: y + d - h, width: w, height: h, background: faces.front, transformOrigin: "50% 100%", transform: `translateZ(${f(z)}px) rotateX(-90deg)`, boxShadow: glow }}>{front}</div>
      <div className="face" style={{ ...base, left: x + w - h, top: y, width: h, height: d, background: faces.side, transformOrigin: "100% 50%", transform: `translateZ(${f(z)}px) rotateY(90deg)` }} />
      <div className="face" style={{ ...base, left: x, top: y, width: h, height: d, background: faces.sideL ?? faces.side, transformOrigin: "0% 50%", transform: `translateZ(${f(z)}px) rotateY(-90deg)` }} />
      {back && <div className="face" style={{ ...base, left: x, top: y, width: w, height: h, background: faces.back ?? faces.side, transformOrigin: "50% 0%", transform: `translateZ(${f(z)}px) rotateX(90deg)` }} />}
    </>
  );
};

/** Something flat that always faces the camera, its foot at (x, y, z): a label, a figure, a logo. */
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

/** The floor: a dark plane with a fine grid, centred on (cx, cy). */
export const Floor: React.FC<{ cx?: number; cy?: number; w: number; d: number; step?: number; glow?: string; children?: React.ReactNode }> = ({ cx = 0, cy = 0, w, d, step = 60, glow, children }) => (
  <div className="face" style={{
    left: cx - w / 2, top: cy - d / 2, width: w, height: d,
    background: [
      glow ?? "radial-gradient(50% 50% at 50% 50%, rgba(255,200,90,0.06), transparent 75%)",
      `repeating-linear-gradient(0deg, rgba(255,215,150,0.09) 0 1.5px, transparent 1.5px ${step}px)`,
      `repeating-linear-gradient(90deg, rgba(255,215,150,0.09) 0 1.5px, transparent 1.5px ${step}px)`,
      "radial-gradient(60% 60% at 50% 50%, #120f0a, #04060b 100%)",
    ].join(", "),
  }}>{children}</div>
);

/** The account's picture with a line beside it, to close the reel. */
export const Sign: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div className="sign" style={style}><Img src={profile} alt="" /><span>{children}</span></div>
);


// ---------------------------------------------------------------- the vault hall

export const GOLD = ["#fff0c2", "#f0b53a", "#6b4a0c"] as const;
export const TEAL = ["#c7f4ff", "#3fc6e0", "#0e4a5a"] as const;
/** Bitcoin, the last daily close (UTC) of each week of 2026, $; the last is 3 Dec at 18:06 Madrid. */
export const WEEKS = ["2026-01-04","2026-01-11","2026-01-18","2026-01-25","2026-02-01","2026-02-08","2026-02-15","2026-02-22","2026-03-01","2026-03-08","2026-03-15","2026-03-22","2026-03-29","2026-04-05","2026-04-12","2026-04-19","2026-04-26","2026-05-03","2026-05-10","2026-05-17","2026-05-24","2026-05-31","2026-06-07","2026-06-14","2026-06-21","2026-06-28","2026-07-05","2026-07-12","2026-07-19","2026-07-26","2026-08-02","2026-08-09","2026-08-16","2026-08-23","2026-08-30","2026-09-06","2026-09-13","2026-09-20","2026-09-27","2026-10-04","2026-10-11","2026-10-18","2026-10-25","2026-11-01","2026-11-08","2026-11-15","2026-11-22","2026-11-29","2026-12-03"];
export const BTC = [91413,90827,93634,86572,76974,70265,68788,67659,65738,65970,72790,67845,65955,68982,70753,73856,78658,78538,82139,77429,76981,73580,63240,65710,63238,59532,63548,63758,64691,65340,63482,64845,62819,77755,77668,80350,76838,81143,84458,86480,83679,82018,80024,78248,74585,65305,61162,59959,53912];
/** Along the back wall: 30 px a week, this week at x = 0, y = YW; 0.006 px a dollar. */
export const BX = 30, BZ = 0.006, YW = -260, BW = 22;
export const bx = (i: number) => (i - (BTC.length - 1)) * BX;

/** Today's towers, % against the last close (Yahoo Finance, 18:06 Madrid): up out of the floor, down into it. */
export const TODAY: { k: string; name: string; logo?: string; pct: number }[] = [
  { k: "NET", name: "Cloudflare", logo: "cloudflare", pct: 17.3 },
  { k: "PANW", name: "Palo Alto", logo: "paloalto", pct: 16.9 },
  { k: "CRWD", name: "CrowdStrike", pct: 15.8 },
  { k: "BTC", name: "Bitcoin", pct: -8.4 },
  { k: "COIN", name: "Coinbase", logo: "coinbase", pct: -8.0 },
  { k: "MSTR", name: "Strategy", pct: -13.2 },
];
/** The towers stand at y = YT, 150 px apart from x = TX0; 20 px a point. */
export const YT = 460, TX0 = -1000, TDX = 210, TZ = 20, TW = 80;
export const tx = (i: number) => TX0 + i * TDX;

/** The hall: a floor of dark stone you can see a little into (where the falling towers sink), and the back wall. */
const Hall: React.FC = () => (
  <>
    <div className="face" style={{ left: -1800, top: -700, width: 2600, height: 1800, transform: "translateZ(-420px)",
      background: "radial-gradient(55% 45% at 60% 55%, #1a0f0c, #050403 100%)" }} />
    <div className="face" style={{ left: -1800, top: -700, width: 2600, height: 1800,
      background: [
        "radial-gradient(40% 35% at 60% 45%, rgba(255,200,90,0.08), transparent 75%)",
        "repeating-linear-gradient(0deg, rgba(255,215,150,0.09) 0 1.5px, transparent 1.5px 60px)",
        "repeating-linear-gradient(90deg, rgba(255,215,150,0.09) 0 1.5px, transparent 1.5px 60px)",
        "linear-gradient(180deg, rgba(14,11,8,0.74), rgba(10,8,6,0.62))"].join(", "),
      boxShadow: "inset 0 0 0 2px rgba(255,215,150,0.12)" }} />
  </>
);

/** Bitcoin's year along the back wall. `upto`: how many weeks stand; `lit`: weeks drawn bright. */
export const Wall: React.FC<{ upto?: number; lit?: [number, number]; opacity?: number }> = ({ upto = 99, lit, opacity = 1 }) => (
  <>
    {BTC.map((v, i) => {
      const g = clamp(upto - i);
      if (g <= 0) return null;
      const on = !lit || (i >= lit[0] && i <= lit[1]);
      const last = i === BTC.length - 1;
      return <Box key={i} x={bx(i) - BW / 2} y={YW - BW / 2} w={BW} d={BW} h={Math.max(0.01, v * BZ * ease(g))} opacity={opacity * (on ? 1 : 0.3)}
        faces={last
          ? { top: "#ffc4bd", front: "linear-gradient(180deg, #ff6a5e, #5a1410)", side: "linear-gradient(180deg, #5a1410, #070404)" }
          : { top: GOLD[0], front: `linear-gradient(180deg, ${GOLD[1]}, ${GOLD[2]})`, side: `linear-gradient(180deg, ${GOLD[2]}, #070504)` }} />;
    })}
    {[["ene", 0], ["abr", 13], ["jul", 26], ["oct", 39]].map(([l, i]) => (
      <Bill key={l as string} x={bx(i as number)} y={YW + 60} z={2} anchor="middle" opacity={opacity}><div className="gmark">{l}</div></Bill>
    ))}
  </>
);

/** The vault of bitcoin: one door, one lock. `open` from 0 to 1 turns the wheel. */
export const Vault: React.FC<{ turn?: number; opacity?: number }> = ({ turn = 0, opacity = 1 }) => (
  <Box x={120} y={-420} w={380} d={200} h={460} opacity={opacity} glow="0 0 120px rgba(240,181,58,0.25)"
    faces={{ top: "linear-gradient(90deg, #3a3530, #57504a)", front: "linear-gradient(180deg, #4a443d, #1b1815)", side: "linear-gradient(180deg, #2a2622, #0b0908)", sideL: "#2a2622" }}
    front={<div className="door"><div className="ring"><div className="wheel" style={{ transform: `rotate(${(turn * 270).toFixed(1)}deg)` }}><i /><i /><i /></div><b>₿</b></div></div>} />
);

/** A row of bank doors, each with its own lock; the locks change colour one after another as `swap` goes from 0 to 1. */
export const Banks: React.FC<{ swap?: number; opacity?: number }> = ({ swap = 0, opacity = 1 }) => (
  <>
    {Array.from({ length: 7 }, (_, k) => {
      const p = ease(clamp(swap * 8 - k));
      return <Box key={k} x={-1180 + k * 150} y={40} w={110} d={60} h={220} opacity={opacity}
        faces={{ top: "#3b3f46", front: "linear-gradient(180deg, #30343b, #15171b)", side: "#1b1e22" }}
        front={<div className="bank"><span className="lock" style={{ background: p > 0.5 ? TEAL[1] : GOLD[1], boxShadow: `0 0 ${(14 + 20 * p).toFixed(0)}px ${p > 0.5 ? TEAL[1] : GOLD[1]}`, transform: `scale(${(1 + 0.25 * Math.sin(Math.PI * p)).toFixed(3)})` }} /></div>} />;
    })}
  </>
);

/** Today's towers; `grow` from 0 to 1 raises them, `only`: indexes drawn bright. */
export const Towers: React.FC<{ grow?: number; only?: number[]; opacity?: number; labels?: boolean }> = ({ grow = 1, only, opacity = 1, labels = true }) => (
  <>
    {TODAY.map((s, i) => {
      const on = !only || only.includes(i);
      const h = Math.abs(s.pct) * TZ * ease(grow);
      const up = s.pct > 0;
      const o = opacity * (on ? 1 : 0.25);
      return (
        <React.Fragment key={s.k}>
          {up
            ? <Box x={tx(i) - TW / 2} y={YT - TW / 2} w={TW} d={TW} h={Math.max(0.01, h)} opacity={o}
                faces={{ top: "#c4ffe6", front: "linear-gradient(180deg, #3ee6a0, #0b5a3c)", side: "linear-gradient(180deg, #0b5a3c, #040806)" }} />
            : <Box x={tx(i) - TW / 2} y={YT - TW / 2} z={-h} w={TW} d={TW} h={Math.max(0.01, h)} opacity={o}
                faces={{ top: "#ffc4bd", front: "linear-gradient(0deg, #ff6a5e, #5a1410)", side: "linear-gradient(0deg, #5a1410, #070404)" }} />}
          {labels && <Bill x={tx(i)} y={YT} z={up ? h + 16 : 16} opacity={o * clamp(grow * 3 - 1.5)}>
            <div className={`dtag ${up ? "up" : "down"}`}>{(up ? "+" : "") + es(s.pct, 1)} %<small>{s.name}</small></div>
          </Bill>}
        </React.Fragment>
      );
    })}
  </>
);

/** The whole hall, with its parts at the given strengths. */
export const Hall3D: React.FC<{ wall?: number; upto?: number; lit?: [number, number]; vault?: number; turn?: number; banks?: number; swap?: number; towers?: number; grow?: number; only?: number[]; labels?: boolean }> = ({
  wall = 1, upto, lit, vault = 1, turn = 0, banks = 1, swap = 0, towers = 1, grow = 1, only, labels = true,
}) => (
  <>
    <Hall />
    {wall > 0 && <Wall upto={upto} lit={lit} opacity={wall} />}
    {vault > 0 && <Vault turn={turn} opacity={vault} />}
    {banks > 0 && <Banks swap={swap} opacity={banks} />}
    {towers > 0 && <Towers grow={grow} only={only} opacity={towers} labels={labels} />}
  </>
);
