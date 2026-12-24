// The reel's opinion, said as one: a real statistic and a bad oracle. Last year it failed (−0.11 %)
// and the S&P 500 is up 8.6 % in 2026, 7,434.91 at 18:06 Madrid against 6,845.50 on 31 Dec 2025
// (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Decades, Frame, Ground, Head, Hi, Piles, Pillars, Sign, Snow, Src, Tag, World, YearTag, between, clamp, ease, glide, gx, gy, gz, pileTop, prog, PILES, TODAY } from "./look/nieve";

export default () => {
  const t = useSeconds();
  const pasado = useSay("pasado"), sube = useSay("ocho");
  const cam = between({ rx: 60, rz: -18, x: 1400, y: 40, z: -640, oy: -70 }, { rx: 60, rz: -30, x: 240, y: 560, z: -420, oy: -110 }, glide(prog(t, 0, Math.max(1, pasado))));
  return (
    <Frame world={<><World cam={cam}><Ground><Decades /><Pillars only={[2025]} dim={ease(prog(t, pasado - 0.3, 0.6))} /><Piles opacity={0.6} /></Ground>
      <YearTag year={2025} tone="red" opacity={ease(prog(t, pasado, 0.5))}>−0,1 %<small>Navidad 2025</small></YearTag></World><Snow n={50} /></>}>
      <Head kick="Nuestra opinión" tone="amber"><h1 className="mid">Una estadística real y un <Hi say="oráculo" tone="amber">mal oráculo</Hi></h1></Head>
      <Card say="siete" tone="key" style={{ left: 72, top: 1060, width: 860 }}>
        <span className="serif" style={{ fontSize: 38, lineHeight: 1.2 }}>Dice algo de <b>estos siete días</b>, no del año que viene.</span>
      </Card>
      <Card say={sube} tone="up" style={{ left: 72, top: 1230, width: 640, padding: "14px 24px" }}>
        <span className="lab" style={{ margin: 0 }}>S&amp;P 500 en 2026: +8,6 %</span>
      </Card>
      <Src style={{ top: 1360 }}>Del 31 de diciembre de 2025 (6.845,50) a hoy a las 18:06 (7.434,91). Yahoo Finance.</Src>
    </Frame>
  );
};
