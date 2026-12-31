// Hook: the last session of 2026. S&P 500 at 7.242,66 at 18:06 Madrid, −1,21 % on Wednesday, +5,8 % in the
// year; the same index with every company weighing the same (RSP) +11,1 % (Yahoo Finance). Readable
// without sound from frame 0: the headline, the two figures and the two lanes ending at the finish.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, DAYS, DayTag, Dust, Frame, GRN, AMB, RED, ICEC, VIO, Track, Head, Hi, Posts, Sign, Src, Tag, Tower, Logo, Num, World, between, clamp, dx, ease, glide, hp, idx, mix, prog, N, OCT6, TK, TX, YA, YB } from "./look/pista";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 70, rz: -28, x: 820, y: 0, z: -900, oy: 300 }, { rx: 66, rz: -40, x: 700, y: 0, z: -980, oy: 290 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<><World cam={cam}><Track><Posts /></Track>
      <DayTag date="2026-12-31" on="a" tone="amb">+5,8 %</DayTag>
      <DayTag date="2026-12-31" on="b" tone="grn">+11,1 %</DayTag></World><Dust /></>}>
      <Head kick="31 de diciembre · el balance de 2026" tone="amber"><h1>El índice contó <Hi tone="amber">la mitad</Hi> del año</h1></Head>
      <Card tone="amber" style={{ left: 72, top: 1060, width: 440 }}>
        <span className="lab">S&amp;P 500 en 2026</span>
        <span className="num sm">+5,8 %</span>
        <small>hoy −1,2 % · 18:06 de España</small>
      </Card>
      <Card tone="up" style={{ left: 540, top: 1060, width: 440 }}>
        <span className="lab">La empresa media</span>
        <span className="num sm">+11,1 %</span>
        <small>las 500, pesando igual (RSP)</small>
      </Card>
      <div className="legend" style={{ position: "absolute", left: 72, top: 1290 }}><span><i style={{ background: "#ffb547" }} />S&amp;P 500</span><span><i style={{ background: "#3ee6a0" }} />Las 500 pesando igual</span></div>
      <Src>Cada poste, lo que sube o baja desde el 31 de diciembre de 2025 (la línea azul es el 0 %), cada tres sesiones. Yahoo Finance.</Src>
    </Frame>
  );
};
