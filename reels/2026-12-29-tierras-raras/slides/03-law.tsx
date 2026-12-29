// What moved them: on Monday 21 Dec the House passed the Export Controls Modernization Act 331 to 0
// (16:33 New York); on Tuesday 22, MP Materials closed +13.95 %, on fears that China would answer by
// restricting rare-earth magnets (Stock Titan, 22 Dec, citing Benzinga). Close on the last nine sessions.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Block, BX, Card, DAYS, DayTag, Dust, Frame, GRN, ICEC, Ground, Head, Hi, Ridges, Sign, Src, Tag, World, between, clamp, dx, ease, glide, hm, hu, idx, mix, prog, BK, N, REB, YM, YU } from "./look/cantera";

export default () => {
  const t = useSeconds();
  const next = useSay("siguiente");
  const cam = between({ rx: 68, rz: -30, x: dx(REB + 2), y: -20, z: -420, oy: 170 }, { rx: 66, rz: -42, x: dx(REB + 4), y: -20, z: -320, oy: 170 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<><World cam={cam}><Ground><Ridges dim={1} /></Ground>
      <DayTag date="2026-12-22" on="m" tone="vio" opacity={ease(prog(t, next, 0.5))}>+13,95 %<small>MP · 22 dic</small></DayTag></World><Dust n={30} /></>}>
      <Head kick="Lo que las mueve" tone="violet"><h1>Una ley <Hi say="chips" tone="violet">de los chips</Hi></h1></Head>
      <Card say="veintiuno" tone="key" style={{ left: 72, top: 1110, width: 900 }}>
        <span className="lab">Lunes 21 dic · Cámara de Representantes</span>
        <span className="serif" style={{ fontSize: 40, lineHeight: 1.15 }}><b>331 a 0</b> para frenar los chips de IA que se venden a China</span>
        <small>Export Controls Modernization Act</small>
      </Card>
      <Src>MP Materials cerró el 22 de diciembre subiendo un 13,95 %. Stock Titan (22 de diciembre, con Benzinga); Yahoo Finance.</Src>
    </Frame>
  );
};
