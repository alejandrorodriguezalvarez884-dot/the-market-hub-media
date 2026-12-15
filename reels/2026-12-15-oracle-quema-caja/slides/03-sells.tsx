// What it sells: cloud infrastructure revenue +146 % (10,000 M$); signed contracts still to deliver
// (RPO) 638,000 M$, against 22,089 M$ of revenue in the quarter (Oracle, 14 Dec 2026).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Contracts, Frame, Ground, Head, Hi, Logo, Site, Src, Tag, World, Year, between, ease, es, glide, prog, yx, yz, YEAR, PEAK_I, PEAK, PREV, NOW, CX, CK, RPO, REV, BX, SLAB, CAPEX, OCF, DEBT, SHARES, Sign } from "./look/obra";

export default () => {
  const t = useSeconds();
  const nube = useSay("ciento"), firm = useSay("firmados");
  const cam = between({ rx: 68, rz: -30, x: 330, y: 0, z: -1000, oy: 420 }, { rx: 62, rz: -40, x: 380, y: 0, z: -1150, oy: 450 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}><Ground><Year opacity={0.3} /><Contracts grow={[1, prog(t, firm - 0.3, 2.2)]} /><Site opacity={0.3} /></Ground>
      <Tag x={CX} z={REV * CK + 30} tone="grn">22.089 M$<small>ventas, 3 meses</small></Tag>
      <Tag x={CX + 260} z={RPO * CK + 30} tone="ice" opacity={ease(prog(t, firm + 1.2, 0.6))}>638.000 M$<small>contratos firmados</small></Tag></World>}>
      <Head kick="Lo que vende" tone="up"><h1>Su nube, <Hi say="ciento" tone="up">+146 %</Hi></h1></Head>
      <Card say={nube} tone="up" style={{ left: 72, top: 1130, width: 600 }}>
        <span className="lab">Infraestructura en la nube</span>
        <span className="num sm">10.000 M$ · +146 %</span>
        <small>en el trimestre, frente a hace un año</small>
      </Card>
      <Src>Bloques a escala: lo pendiente de contratos firmados (RPO) frente a las ventas del trimestre (sep.–nov.). Resultados de Oracle, 14 de diciembre de 2026.</Src>
    </Frame>
  );
};
