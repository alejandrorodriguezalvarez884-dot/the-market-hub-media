// Funding: 20,000 M$ raised in the quarter, about 10,000 in 86.2 million new shares at 116.00 $ and
// 10,000 in senior notes (Oracle, 14 Dec 2026); today 109.04 $ at 18:06 Madrid (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Contracts, Frame, Ground, Head, Hi, Logo, Site, Src, Tag, World, Year, between, ease, es, glide, prog, yx, yz, YEAR, PEAK_I, PEAK, PREV, NOW, CX, CK, RPO, REV, BX, SLAB, CAPEX, OCF, DEBT, SHARES, Sign } from "./look/obra";

export default () => {
  const t = useSeconds();
  const deuda = useSay("deuda"), acc = useSay("acciones"), hoy = useSay("Hoy");
  const cam = between({ rx: 64, rz: -36, x: 1080, y: 0, z: -900, oy: 470 }, { rx: 60, rz: -26, x: 1080, y: 0, z: -950, oy: 470 }, glide(prog(t, 0, 9)));
  const d = prog(t, deuda - 0.2, 1.4), e = prog(t, acc - 0.2, 1.4);
  return (
    <Frame world={<World cam={cam}><Ground><Year opacity={0.2} /><Contracts opacity={0.3} /><Site gap={1 - ease(e) * 0.6} debt={d} eq={e} /></Ground>
      <Tag x={BX + 640} z={(OCF + DEBT / 2) * SLAB} tone="ice" opacity={ease(prog(t, deuda + 0.6, 0.5))}>10.000 M$<small>deuda nueva</small></Tag>
      <Tag x={BX + 640} z={(OCF + DEBT + SHARES / 2) * SLAB + 40} tone="vio" opacity={ease(prog(t, acc + 0.6, 0.5))}>10.000 M$<small>acciones nuevas</small></Tag></World>}>
      <Head kick="Cómo lo paga"><h1>Capta <Hi say="veinte" tone="ice">20.000 M$</Hi></h1></Head>
      <Card say={hoy} tone="key" style={{ left: 72, top: 1130, width: 860 }}>
        <div className="line"><span>Acciones nuevas, vendidas a</span><b>116,00 $</b></div>
        <div className="line"><span>Oracle hoy, a las 18:06</span><b className="down">109,04 $</b></div>
      </Card>
      <Src>86,2 millones de acciones nuevas y 10.000 millones en bonos, en el trimestre. Resultados de Oracle (14 de diciembre); precio, Yahoo Finance.</Src>
    </Frame>
  );
};
