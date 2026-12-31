// The opinion: 2026 was not a bad year for the stock market; it was for what weighs most in the index,
// AI. Gap since 6 Oct: S&P 500 −7,4 %, RSP +0,3 % (Yahoo Finance). The camera pulls back over both lanes.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, DAYS, DayTag, Dust, Frame, GRN, AMB, RED, ICEC, VIO, Track, Head, Hi, Posts, Sign, Src, Tag, Tower, Logo, Num, World, between, clamp, dx, ease, glide, hp, idx, mix, prog, N, OCT6, TK, TX, YA, YB } from "./look/pista";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 64, rz: -36, x: 600, y: -20, z: -1000, oy: 220 }, { rx: 58, rz: -26, x: 520, y: -20, z: -1350, oy: 220 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<><World cam={cam}><Track><Posts from={OCT6} dim={0.6} /></Track>
      <DayTag date="2026-12-31" on="a" tone="amb">+5,8 %</DayTag>
      <DayTag date="2026-12-31" on="b" tone="grn">+11,1 %</DayTag></World><Dust /></>}>
      <Head kick="Nuestra lectura" tone="amber"><h1>No fue la bolsa: <Hi say="pesa" tone="amber">fue el peso</Hi></h1></Head>
      <Card tone="key" style={{ left: 72, top: 1060, width: 900 }}>
        <span className="serif" style={{ fontSize: 40, lineHeight: 1.18 }}>A la bolsa no le fue mal en 2026. Le fue mal a <b>lo que más pesa en el índice</b>, la IA.</span>
      </Card>
      <Src>Opinión de Market Hub. Cifras: S&amp;P 500 y RSP, Yahoo Finance, 18:06 de España.</Src>
    </Frame>
  );
};
