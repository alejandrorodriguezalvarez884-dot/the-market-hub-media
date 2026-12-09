// The yield curve named: what the US pays to borrow at each term, from 3 months to 30 years, in a row (today's yields,
// Yahoo Finance, 17:51 in Spain). The camera travels along the road.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Road, Src, Towers, World, between, glide, prog } from "./look/curva";
import { TODAY } from "./look/curva-data";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 70, rz: 24, x: -300, y: 0, z: -1100, oy: 60 }, { rx: 64, rz: 8, x: 40, y: 0, z: -1300, oy: 60 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Ground /><Road /><Towers vals={TODAY} /></World>}>
      <Head kick="El concepto"><h1>La <Hi say="curva">curva de tipos</Hi></h1></Head>
      <Card say="plazo" tone="key" style={{ left: 72, top: 1110, width: 858, padding: "18px 26px" }}>
        <span className="lab">Qué pone en fila</span><b style={{ fontSize: 40, lineHeight: 1.15 }}>Lo que paga EE. UU. por pedir prestado <span className="y">a cada plazo</span></b>
      </Card>
      <Src>Deuda del Tesoro de EE. UU., rendimiento anual a las 17:51 h de hoy. Yahoo Finance.</Src>
    </Frame>
  );
};
