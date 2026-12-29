// Against: part of the business does not depend on Beijing. MP Materials booked 68.0 M$ in nine months
// of 2026 from its price protection agreement with the US Department of War, and begins saleable
// magnet deliveries to GM in the fourth quarter (MP Materials, 5 Nov 2026). A block of ice beside revenue.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Block, BX, Card, DAYS, DayTag, Dust, Frame, GRN, ICEC, Ground, Head, Hi, Ridges, Sign, Src, Tag, World, between, clamp, dx, ease, glide, hm, hu, idx, mix, prog, BK, N, REB, YM, YU } from "./look/cantera";

export default () => {
  const t = useSeconds();
  const ppa = useSay("sesenta"), gm = useSay("imanes");
  const cam = between({ rx: 64, rz: -26, x: 1650, y: -60, z: -810, oy: 160 }, { rx: 62, rz: -14, x: 1850, y: -60, z: -730, oy: 150 }, glide(prog(t, 0, 6)));
  return (
    <Frame world={<><World cam={cam}><Ground><Ridges hot={N} dim={0.6} />
      <Block x={BX - 120} m={53.6} c={GRN} />
      <Block x={BX + 80} m={147.7} c={GRN} />
      <Block x={BX + 280} m={68.0} grow={prog(t, ppa, 1)} c={ICEC} glow="0 0 50px rgba(127,227,255,0.4)" /></Ground>
      <Tag x={BX + 355} y={15} z={68 * BK + 24} tone="ice" small opacity={ease(prog(t, ppa + 0.8, 0.4))}>68,0 M$<small>en 9 meses</small></Tag></World><Dust n={30} /></>}>
      <Head kick="En contra" tone="up"><h1>Lo que <Hi say="depende" tone="ice">no depende</Hi> de Pekín</h1></Head>
      <Card say={ppa} tone="ice" style={{ left: 72, top: 1040, width: 520 }}>
        <span className="lab">Precio mínimo del Gobierno</span>
        <span className="num sm">68,0 M$</span>
        <small>cobrados por MP en nueve meses</small>
      </Card>
      <Card say={gm} style={{ left: 620, top: 1040, width: 360 }}>
        <span className="lab">Imanes</span>
        <span className="num sm" style={{ fontSize: 46 }}>General Motors</span>
        <small>ventas desde el 4.º trimestre</small>
      </Card>
      <Src>Acuerdo de protección de precios con el Departamento de Guerra de EE. UU. MP Materials, resultados del 5 de noviembre de 2026.</Src>
    </Frame>
  );
};
