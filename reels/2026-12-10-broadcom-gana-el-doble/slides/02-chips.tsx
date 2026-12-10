// AI semiconductor revenue: 22.3 bn $ in Q4 FY2026, +245 % (so about 6.46 bn a year earlier, our
// calculation), and 26.0 bn expected in Q1 FY2027 (Broadcom, 8-K of 9 Dec 2026, exhibit 99.1).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { AI, AK, AX, Card, Chips, Frame, Ground, Head, Hi, Session, Src, Stacks, Tag, World, between, ease, glide, prog } from "./look/pila";

export default () => {
  const t = useSeconds();
  const now = useSay("veintidós"), triple = useSay("triple"), next = useSay("espera");
  const cam = between({ rx: 70, rz: -30, x: -1100, y: 0, z: -900, oy: 230 }, { rx: 68, rz: -22, x: -380, y: 0, z: -820, oy: 230 }, glide(prog(t, 0, 4)));
  const g = [prog(t, triple - 0.6, 0.9), prog(t, now - 0.3, 1.2), prog(t, next, 1.2)];
  return (
    <Frame world={<World cam={cam}><Ground><Session opacity={0.4} /><Chips grow={g} /><Stacks opacity={0.4} /></Ground>
      <Tag x={AX[0]} z={AI[0] * AK * ease(g[0]) + 20} tone="ice" opacity={ease(g[0])}>6,5<small>4.º trim. 2025</small></Tag>
      <Tag x={AX[1]} z={AI[1] * AK * ease(g[1]) + 20} tone="grn" opacity={ease(g[1])}>22,3<small>4.º trim. 2026</small></Tag>
      <Tag x={AX[2]} z={AI[2] * AK * ease(g[2]) + 20} tone="grn" opacity={ease(g[2])}>26,0<small>previsión</small></Tag></World>}>
      <Head kick="Chips de inteligencia artificial" tone="up"><h1>Más del <Hi say="triple" tone="up">triple</Hi> en un año</h1></Head>
      <Card say={now} tone="up" style={{ left: 72, top: 1150, width: 440 }}>
        <span className="lab">Ventas en tres meses</span>
        <span className="num sm">22.300 M$</span>
        <small>+245 % en un año</small>
      </Card>
      <Card say={next} style={{ left: 540, top: 1150, width: 410 }}>
        <span className="lab">Próximo trimestre</span>
        <span className="num sm">26.000 M$</span>
        <small>lo que espera Broadcom</small>
      </Card>
      <Src>Miles de millones de dólares. Trimestres fiscales; el de 2025, deducido del +245 % (cálculo nuestro). Broadcom, resultados del 9 de diciembre de 2026 (SEC).</Src>
    </Frame>
  );
};
