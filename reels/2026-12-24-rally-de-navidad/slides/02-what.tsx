// What it is: the last five sessions of the year and the first two of the next; named by Yale Hirsch
// in 1972, published in the 1973 Stock Trader's Almanac; this year from the open of 24 Dec to 5 Jan
// 2027 (Jeff Hirsch, Almanac Trader, 24 Dec 2026). The 25th and 1 Jan the NYSE is shut (NYSE).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Decades, Frame, Ground, Head, Hi, Piles, Pillars, Sign, Snow, Src, Tag, World, YearTag, between, clamp, ease, glide, gx, gy, gz, pileTop, prog, PILES, TODAY } from "./look/nieve";

const DAYS = ["24 dic", "28", "29", "30", "31 dic", "4 ene", "5 ene"];
export default () => {
  const t = useSeconds();
  const siete = useSay("siete"), hirsch = useSay("Hirsch"), ano = useSay("año");
  const cam = between({ rx: 62, rz: -34, x: 80, y: 480, z: -520, oy: -110 }, { rx: 58, rz: -14, x: 0, y: 200, z: -900, oy: -110 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<><World cam={cam}><Ground><Decades /><Pillars /></Ground>
      <YearTag year={2026} tone="amb" opacity={1 - ease(prog(t, hirsch, 0.5))}>Hoy</YearTag></World><Snow /></>}>
      <Head kick="Qué es"><h1>Siete sesiones <Hi say="siete" tone="amber">entre dos años</Hi></h1></Head>
      <Card say={siete} style={{ left: 72, top: 1060, width: 900 }}>
        <span className="lab">Las 5 últimas del año y las 2 primeras del siguiente</span>
        <div className="chips">{DAYS.map((d, i) => <i key={i} style={{ opacity: ease(prog(t, siete + 0.15 * i, 0.3)) }}>{d}</i>)}</div>
      </Card>
      <Card say={hirsch} tone="key" style={{ left: 72, top: 1250, width: 620, padding: "14px 24px" }}>
        <span className="serif" style={{ fontSize: 32 }}>Lo bautizó <b>Yale Hirsch</b> en <b>1972</b></span>
      </Card>
      <Src style={{ top: 1385 }}>El 25 de diciembre y el 1 de enero Wall Street cierra (NYSE). Definición y fechas: Jeff Hirsch, Almanac Trader, 24 de diciembre de 2026.</Src>
    </Frame>
  );
};
