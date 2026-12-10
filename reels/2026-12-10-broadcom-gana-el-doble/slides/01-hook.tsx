// Hook: Broadcom's best results (8-K of 9 Dec 2026); today it went as high as 345.70 $ (+9.3 % on
// 316.37 $) and at 18:07 Madrid it is at 327.38 $ (+3.5 %) (Yahoo Finance, 5-minute bars).
// Readable without sound from frame 0: the headline, the logo, the figures and the session.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Card, Chips, Frame, Ground, Head, Hi, Logo, SESSION, Session, Src, Stacks, Tag, World, between, glide, prog, sx, sz, HIGH, NOW } from "./look/pila";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 70, rz: -24, x: -1480, y: 0, z: -820, oy: 230 }, { rx: 68, rz: -34, x: -1440, y: 0, z: -760, oy: 230 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground><Session /><Chips /><Stacks /></Ground>
      <Tag x={sx(4)} z={sz(HIGH) + 20} tone="grn">+9,3 %<small>máximo · 15:50</small></Tag>
      <Tag x={sx(SESSION.length - 1)} z={sz(NOW) + 20}>+3,5 %<small>18:07</small></Tag></World>}>
      <Head kick="Jueves 10 de diciembre · el día después" tone="amber"><h1><Hi tone="up">Gana casi el doble</Hi> y vale menos</h1></Head>
      <Card style={{ left: 72, top: 1130, width: 300, height: 150, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Logo name="broadcom" h={90} />
      </Card>
      <Card tone="amber" style={{ left: 400, top: 1130, width: 550 }}>
        <span className="lab">Broadcom hoy · 18:07</span>
        <span className="num sm">327,38 $ · +3,5 %</span>
        <small>llegó a 345,70 $ (+9,3 %)</small>
      </Card>
      <Src>Hora de España. Pilares: cierre de cada 5 minutos desde la apertura; la lámina, el cierre del 9 de diciembre (316,37 $). Yahoo Finance; resultados, Broadcom (SEC).</Src>
    </Frame>
  );
};
