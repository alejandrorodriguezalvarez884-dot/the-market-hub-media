// Hook: Oracle +10.6 % today (98.60 $ on Monday, 109.04 $ at 18:06 Madrid; Yahoo Finance); revenue
// +38 % and, in the quarter, capex of 30,825 M$ against 6,407 M$ of operating cash flow: 4.8 times
// (Oracle's results of 14 Dec 2026). Readable without sound from frame 0: headline, logo, figures, the year.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Contracts, Frame, Ground, Head, Hi, Logo, Site, Src, Tag, World, Year, between, ease, es, glide, prog, yx, yz, YEAR, PEAK_I, PEAK, PREV, NOW, CX, CK, RPO, REV, BX, SLAB, CAPEX, OCF, DEBT, SHARES, Sign } from "./look/obra";

export default () => {
  const t = useSeconds();
  const five = useSay("cinco");
  const cam = between({ rx: 70, rz: -26, x: -1480, y: 0, z: -760, oy: 240 }, { rx: 66, rz: -36, x: -1300, y: 0, z: -820, oy: 240 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}><Ground><Year /><Contracts /><Site /></Ground>
      <Tag x={yx(YEAR.length - 1)} z={yz(NOW) + 24} tone="grn">+10,6 %<small>hoy · 18:06</small></Tag></World>}>
      <Head kick="Martes 15 de diciembre · tras sus cuentas" tone="amber"><h1><Hi tone="up">Vende más</Hi> y <Hi say="cinco" tone="amber">quema caja</Hi></h1></Head>
      <Card style={{ left: 72, top: 1110, width: 300, height: 170, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Logo name="oracle" h={70} />
      </Card>
      <Card tone="up" style={{ left: 400, top: 1110, width: 540 }} gone={five}>
        <span className="lab">Oracle hoy · 18:06</span>
        <span className="num sm">109,04 $ · +10,6 %</span>
        <small>ventas del trimestre, +38 %</small>
      </Card>
      <Card say={five} tone="amber" style={{ left: 400, top: 1110, width: 540 }}>
        <span className="lab">Invirtió en 3 meses</span>
        <span className="num sm">4,8 veces</span>
        <small>lo que le dejó su negocio</small>
      </Card>
      <Src>Hora de España. Pilares: un cierre por semana de Oracle en el último año; el verde, hoy a las 18:06. Yahoo Finance; resultados de Oracle (14 de diciembre).</Src>
    </Frame>
  );
};
