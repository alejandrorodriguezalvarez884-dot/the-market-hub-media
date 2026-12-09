// Today the curve rises: 3 months 4.25 %, 10 years 4.97 %; the long end pays about 0.72 points more than the short
// (Yahoo Finance, 17:51 in Spain).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Road, Src, Towers, World, between, glide, prog } from "./look/curva";
import { TODAY } from "./look/curva-data";

export default () => {
  const t = useSeconds();
  const tres = useSay("tres"), diez = useSay("diez"), largo = useSay("largo");
  const cam = between({ rx: 58, rz: -28, x: 140, y: 0, z: -1150, oy: 20 }, { rx: 62, rz: -12, x: 40, y: 0, z: -1250, oy: 20 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Ground /><Road /><Towers vals={TODAY} grow={[prog(t, tres - 0.3, 0.9), prog(t, diez - 0.8, 0.9), prog(t, diez - 0.3, 0.9), prog(t, largo - 0.3, 0.9)]} /></World>}>
      <Head kick="Hoy, a las 17:51 h"><h1>Hoy, la curva <Hi say="sube" tone="up">sube</Hi></h1></Head>
      <Card say="tres" style={{ left: 72, top: 1120, width: 280, padding: "16px 22px" }}>
        <span className="lab">3 meses</span><span className="num sm">4,25 %</span>
      </Card>
      <Card say="diez" style={{ left: 372, top: 1120, width: 280, padding: "16px 22px" }}>
        <span className="lab">10 años</span><span className="num sm">4,97 %</span>
      </Card>
      <Card say={largo} tone="up" style={{ left: 672, top: 1120, width: 258, padding: "16px 22px" }}>
        <span className="lab">Diferencia</span><span className="num sm">+0,72</span><small>puntos</small>
      </Card>
      <Src>Deuda del Tesoro de EE. UU. a 13 semanas, 5, 10 y 30 años. Yahoo Finance.</Src>
    </Frame>
  );
};
