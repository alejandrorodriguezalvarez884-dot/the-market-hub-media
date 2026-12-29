// The opinion: they are priced as insurance against China, not for what they sell. MP Materials'
// revenue in the third quarter of 2026, 147.7 M$ against 53.6 M$ a year before, +176 % (MP Materials,
// 5 Nov 2026); its stock −55.2 % from 6 May to 16 Dec (Yahoo Finance). Blocks: a million $ is BK px.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Block, BX, Card, DAYS, DayTag, Dust, Frame, GRN, ICEC, Ground, Head, Hi, Ridges, Sign, Src, Tag, World, between, clamp, dx, ease, glide, hm, hu, idx, mix, prog, BK, N, REB, YM, YU } from "./look/cantera";

export default () => {
  const t = useSeconds();
  const rev = useSay("ingresos"), half = useSay("mitad");
  const cam = between({ rx: 66, rz: -36, x: 1300, y: -100, z: -950, oy: 180 }, { rx: 64, rz: -26, x: 1650, y: -60, z: -810, oy: 160 }, glide(prog(t, 0, 4)));
  return (
    <Frame world={<><World cam={cam}><Ground><Ridges hot={N} dim={0} />
      <Block x={BX - 120} m={53.6} grow={prog(t, rev, 0.8)} c={GRN} />
      <Block x={BX + 80} m={147.7} grow={prog(t, rev + 0.5, 1)} c={GRN} glow="0 0 50px rgba(62,230,160,0.35)" /></Ground>
      <Tag x={BX - 45} y={15} z={53.6 * BK + 24} tone="grn" small opacity={ease(prog(t, rev + 0.6, 0.4))}>53,6 M$<small>3T 2025</small></Tag>
      <Tag x={BX + 155} y={15} z={147.7 * BK + 24} tone="grn" small opacity={ease(prog(t, rev + 1.2, 0.4))}>147,7 M$<small>3T 2026</small></Tag>
      <DayTag date="2026-12-16" on="m" tone="vio" small opacity={ease(prog(t, half, 0.5))}>−55 %<small>la acción</small></DayTag></World><Dust n={30} /></>}>
      <Head kick="Nuestra lectura" tone="amber"><h1>Un seguro <Hi say="seguro" tone="amber">contra China</Hi></h1></Head>
      <Card tone="key" style={{ left: 72, top: 1040, width: 900 }}>
        <span className="serif" style={{ fontSize: 38, lineHeight: 1.18 }}>Se pagan por lo que <b>China pueda hacer</b>, no por lo que venden</span>
      </Card>
      <Card say={rev} tone="up" style={{ left: 72, top: 1210, width: 900, padding: "14px 26px" }}>
        <div className="line"><span>MP, ingresos del 3.er trimestre</span><b className="up">+176 %</b></div>
        <div className="line"><span>MP, la acción (6 may – 16 dic)</span><b className="down">{t >= half ? "−55,2 %" : "…"}</b></div>
      </Card>
      <Src>Opinión de Market Hub. Ingresos: MP Materials, resultados del 5 de noviembre. Acción: Yahoo Finance.</Src>
    </Frame>
  );
};
