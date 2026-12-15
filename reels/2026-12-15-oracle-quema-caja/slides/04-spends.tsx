// What it spends: capex 30,825 M$ in the quarter (TradingKey), operating cash flow 6,407 M$ and
// free cash flow −24,418 M$ (Oracle, 14 Dec 2026). One slab = 1,000 M$.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Contracts, Frame, Ground, Head, Hi, Logo, Site, Src, Tag, World, Year, between, ease, es, glide, prog, yx, yz, YEAR, PEAK_I, PEAK, PREV, NOW, CX, CK, RPO, REV, BX, SLAB, CAPEX, OCF, DEBT, SHARES, Sign } from "./look/obra";

export default () => {
  const t = useSeconds();
  const inv = useSay("invirtió"), seis = useSay("seis"), falt = useSay("faltaron");
  const cam = between({ rx: 66, rz: -28, x: 1060, y: 0, z: -800, oy: 440 }, { rx: 60, rz: -38, x: 1060, y: 0, z: -950, oy: 460 }, glide(prog(t, 0, 11)));
  const cap = prog(t, inv, 3), ocf = prog(t, seis, 1.2), gap = ease(prog(t, falt, 0.8));
  return (
    <Frame world={<World cam={cam}><Ground><Year opacity={0.2} /><Contracts opacity={0.3} /><Site cap={cap} ocf={ocf} gap={gap} /></Ground>
      <Tag x={BX} z={CAPEX * SLAB * ease(cap) + 30} opacity={ease(prog(t, inv + 0.4, 0.6))}>30.825 M$<small>invertido</small></Tag>
      <Tag x={BX + 260} z={OCF * SLAB + 30} tone="grn" opacity={ease(prog(t, seis + 0.2, 0.6)) * (1 - gap)}>6.407 M$<small>le dejó el negocio</small></Tag>
      <Tag x={BX + 260} z={CAPEX * SLAB + 30} tone="red" opacity={gap}>−24.418 M$<small>faltan</small></Tag></World>}>
      <Head kick="Lo que gasta" tone="amber"><h1>Invierte más <Hi say="faltaron" tone="down">de lo que entra</Hi></h1></Head>
      <Card style={{ left: 72, top: 1180, width: 880, padding: "16px 24px" }}>
        <div className="legend"><span><i style={{ background: "#ffb547" }} />Inversión</span><span><i style={{ background: "#3ee6a0" }} />Caja del negocio</span><span><i style={{ background: "#ff6a5e" }} />Lo que falta</span></div>
        <small>Cada losa, 1.000 millones de dólares · trimestre de septiembre a noviembre</small>
      </Card>
      <Src>Caja del negocio: flujo de caja operativo; lo que falta: flujo de caja libre. Resultados de Oracle (14 de diciembre); inversión, TradingKey.</Src>
    </Frame>
  );
};
