// The year, base 100 on 31 Dec 2025: up to June the Russell gained 21.9 % and the S&P 9.6 %; from its peak of 14 Aug the
// Russell has lost 13.7 %; on the year both end near 7 % (S&P +7.3 %, Russell +6.7 %). Yahoo Finance, daily closes.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Harbour, Head, Hi, Src, Water, World, between, ease, glide, prog } from "./look/puerto";
import { DATES, RUT, SPX } from "./look/year";

const W = 800, H = 430, PAD = 8;
const lo = 88, hi = 128;
const X = (i: number) => PAD + (i / (DATES.length - 1)) * (W - 2 * PAD);
const Y = (v: number) => H - ((v - lo) / (hi - lo)) * H;
const base = (a: number[]) => a.map((v) => (v / a[0]) * 100);
const R = base(RUT), S = base(SPX);
const path = (a: number[], n: number) => a.slice(0, Math.max(2, n)).map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(" ");
const JUN = DATES.indexOf("2026-06-30"), AUG = DATES.indexOf("2026-08-14"), END = DATES.length - 1;

export default () => {
  const t = useSeconds();
  const j = useSay("junio"), a = useSay("agosto"), y = useSay("año");
  const draw = Math.round(END * Math.max(ease(prog(t, 0.2, 1.4)) * (JUN / END), Math.min(1, glide(prog(t, j + 1.2, a - j + 0.4)) * (AUG / END) + (JUN / END) * (1 - glide(prog(t, j + 1.2, a - j + 0.4)))), t >= y - 0.3 ? glide(prog(t, y - 0.3, 0.8)) * (1 - AUG / END) + AUG / END : 0));
  const cam = between({ rx: 60, rz: -8, x: 200, y: 0, z: -1100, oy: 120 }, { rx: 58, rz: 8, x: 200, y: 0, z: -1100, oy: 120 }, glide(prog(t, 0, 11)));
  const dot = (i: number, v: number, c: string, label: string, dy: number, show: number, dx = 0, anchor = "middle") => show > 0 && (
    <g opacity={show}>
      <circle cx={X(i)} cy={Y(v)} r={9} fill={c} stroke="#fffdf8" strokeWidth={3} />
      <text x={X(i) + dx} y={Y(v) + dy} textAnchor={anchor as never} fontSize={26} fill={c}>{label}</text>
    </g>
  );
  return (
    <Frame world={<World cam={cam}><Water amp={0.9} /><Harbour boats={40} amp={0.9} /></World>}>
      <Head kick="El año, en base 100"><h1>La barca <Hi say="sube" tone="up">sube más</Hi> y <Hi say="baja" tone="down">baja más</Hi></h1></Head>
      <Card style={{ left: 72, right: 150, top: 640, padding: "18px 24px" }}>
        <div className="leg"><span><i style={{ background: "#e08a00" }} />Russell 2000</span><span><i style={{ background: "#2e4a6e" }} />S&amp;P 500</span></div>
        <svg className="chart" width={W} height={H + 40} viewBox={`0 -10 ${W} ${H + 40}`}>
          <line x1={0} x2={W} y1={Y(100)} y2={Y(100)} stroke="rgba(23,20,15,0.25)" strokeDasharray="6 6" />
          <path d={path(S, draw + 1)} fill="none" stroke="#2e4a6e" strokeWidth={5} strokeLinejoin="round" />
          <path d={path(R, draw + 1)} fill="none" stroke="#e08a00" strokeWidth={6} strokeLinejoin="round" />
          {dot(JUN, R[JUN], "#e08a00", "+21,9 %", -18, draw >= JUN ? ease(prog(t, j, 0.4)) : 0, -14, "end")}
          {dot(JUN, S[JUN], "#2e4a6e", "+9,6 %", 42, draw >= JUN ? ease(prog(t, j + 0.6, 0.4)) : 0, 0, "middle")}
          {dot(AUG, R[AUG], "#e08a00", "máx. 14 ago.", -18, draw >= AUG ? ease(prog(t, a, 0.4)) : 0, 14, "start")}
          {dot(END, R[END], "#d6402f", "", 0, draw >= END - 1 ? ease(prog(t, a + 0.8, 0.4)) : 0)}
          {draw >= END - 1 && <text x={W - 6} y={H - 14} textAnchor="end" fontSize={26} fill="#d6402f" opacity={ease(prog(t, a + 0.8, 0.4))}>Russell: −13,7 % desde el máx.</text>}
          <text x={6} y={H + 26} fontSize={20} fill="#7a7264">ene.</text>
          <text x={X(JUN)} y={H + 26} fontSize={20} fill="#7a7264" textAnchor="middle">jun.</text>
          <text x={W - 6} y={H + 26} fontSize={20} fill="#7a7264" textAnchor="end">30 dic.</text>
        </svg>
      </Card>
      <Card say={y} tone="key" style={{ left: 72, right: 150, top: 1210, padding: "12px 26px" }}>
        <div className="line"><span>En el año · S&amp;P 500</span><b className="up">+7,3 %</b></div>
        <div className="line"><span>En el año · Russell 2000</span><b className="up">+6,7 %</b></div>
      </Card>
      <Src style={{ top: 1400 }}>Base 100 = cierre del 31 dic. 2025; hoy, a las 18:06. Yahoo Finance.</Src>
    </Frame>
  );
};
