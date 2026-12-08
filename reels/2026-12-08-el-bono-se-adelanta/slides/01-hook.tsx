// Hook: the Fed decides on 9 Dec with projections (federalreserve.gov); the 10-year yield, 4.987 % at
// 17:52 Madrid, its third day down (5.076 → 5.022 → 5.004 → 4.987; Yahoo Finance, ^TNX).
// Readable without sound from frame 0: the headline, the figure and the dam with its last weeks.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Card, Dam, Frame, Head, Hi, Over, Src, World, between, glide, prog } from "./look/presa";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 72, rz: -26, x: -260, y: 0, z: -560, oy: 140 }, { rx: 70, rz: -36, x: -200, y: 0, z: -470, oy: 140 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Dam /><Over i={49} row="bond">4,99 %<small>bono 10 años · hoy</small></Over></World>}>
      <Head kick="Martes 8 de diciembre · la víspera de la Fed" tone="amber"><h1>El bono <Hi tone="amber">se adelanta</Hi> a la Fed</h1></Head>
      <Card tone="amber" style={{ left: 72, top: 1150, width: 470 }}>
        <span className="lab">Bono a 10 años de EE. UU.</span>
        <span className="num sm">4,99 %</span>
        <small>17:52 · tercer día a la baja</small>
      </Card>
      <Card say="previsiones" tone="up" style={{ left: 570, top: 1150, width: 380 }}>
        <span className="lab">Mañana, 9 dic</span>
        <span className="num sm">La Fed</span>
        <small>decide, con previsiones</small>
      </Card>
      <Src style={{ top: 1360 }}>Hora de España. Pilares: último cierre de cada semana de 2026, desde el 3 %. Yahoo Finance; el calendario, Reserva Federal.</Src>
    </Frame>
  );
};
