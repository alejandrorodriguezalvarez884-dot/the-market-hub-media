// The year: highest close 248.15 $ on 1 Jun 2026, 98.60 $ on Monday 14 Dec (−60.3 %) (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Contracts, Frame, Ground, Head, Hi, Logo, Site, Src, Tag, World, Year, between, ease, es, glide, prog, yx, yz, YEAR, PEAK_I, PEAK, PREV, NOW, CX, CK, RPO, REV, BX, SLAB, CAPEX, OCF, DEBT, SHARES, Sign } from "./look/obra";

export default () => {
  const t = useSeconds();
  const jun = useSay("junio"), ayer = useSay("Ayer");
  const cam = between({ rx: 74, rz: -14, x: -1700, y: 0, z: -900, oy: 330 }, { rx: 70, rz: -22, x: -1300, y: 0, z: -900, oy: 330 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Ground><Year upto={prog(t, 0, Math.max(1, ayer)) * (YEAR.length - 1) + 1} peak={1} /><Contracts opacity={0.35} /><Site opacity={0.3} /></Ground>
      <Tag x={yx(PEAK_I)} z={yz(PEAK) + 24} tone="ice" opacity={ease(prog(t, jun - 0.1, 0.5))}>248,15 $<small>1 de junio</small></Tag>
      <Tag x={yx(YEAR.length - 2)} z={yz(PREV) + 24} opacity={ease(prog(t, ayer - 0.1, 0.5))}>98,60 $<small>lunes 14</small></Tag></World>}>
      <Head kick="De dónde viene"><h1>Del máximo, <Hi say="Ayer" tone="amber">−60 %</Hi></h1></Head>
      <Src>Cierres de Oracle, uno por semana desde el 15 de diciembre de 2025, con el más alto del año (1 de junio) y el lunes. Yahoo Finance.</Src>
    </Frame>
  );
};
