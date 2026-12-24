// What would make us doubt it: 2007's Christmas fell 2.51 % and 2008 lost 38.5 % (Yahoo Finance,
// computed here); 17 cases are few; and the Almanac also reads "lower prices later in the year", not
// only how the year ends (Jeff Hirsch, 24 Dec 2026).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Decades, Frame, Ground, Head, Hi, Piles, Pillars, Sign, Snow, Src, Tag, World, YearTag, between, clamp, ease, glide, gx, gy, gz, pileTop, prog, PILES, TODAY } from "./look/nieve";

export default () => {
  const t = useSeconds();
  const ocho = useSay("ocho"), pocos = useSay("pocos"), alm = useSay("almanaque");
  const cam = between({ rx: 60, rz: -30, x: 240, y: 560, z: -420, oy: -110 }, { rx: 62, rz: -20, x: 260, y: 300, z: -380, oy: -110 }, glide(prog(t, 0, 3)));
  return (
    <Frame world={<><World cam={cam}><Ground><Decades /><Pillars only={[2007]} dim={1} today={0} /></Ground>
      <YearTag year={2007} tone="red">−2,5 %<small>Navidad 2007</small></YearTag></World><Snow n={50} /></>}>
      <Head kick="Lo que me haría dudar" tone="down"><h1>2007, y <Hi say="pocos" tone="ice">pocos casos</Hi></h1></Head>
      <Card say={ocho} tone="down" style={{ left: 72, top: 1060, width: 440 }}>
        <span className="lab">S&amp;P 500 en 2008</span>
        <span className="num sm">−38,5 %</span>
      </Card>
      <Card say={pocos} style={{ left: 540, top: 1060, width: 440 }}>
        <span className="lab">Navidades en rojo</span>
        <span className="num sm">17</span>
        <small>con un año completo detrás</small>
      </Card>
      <Card say={alm} tone="key" style={{ left: 72, top: 1270, width: 860, padding: "14px 24px", opacity: 1 }}>
        <span className="serif" style={{ fontSize: 30 }}>El almanaque mira también <b>las caídas durante el año</b>, no solo el final.</span>
      </Card>
      <Src style={{ top: 1395 }}>Cierres de Yahoo Finance; cálculo de Market Hub. Almanaque: Jeff Hirsch, 24 de diciembre de 2026.</Src>
    </Frame>
  );
};
