// Hook: at 18:07 in Spain, Nvidia -3.13 % (151.76 $ on 156.67 $), the Nasdaq 100 -0.61 % and the Dow Jones +0.76 %
// (Market Hub overview, Yahoo Finance). From frame 0: the Dow's thirty as today's points, green and red.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Logo, Row, Src, World, between, glide, prog } from "./look/bascula";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 62, rz: -14, x: 0, y: 0, z: -1350, oy: -40 }, { rx: 60, rz: -20, x: 40, y: 0, z: -1300, oy: -40 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Ground /><Row as={1} /></World>}>
      <Head kick="Aprende · los índices"><h1>Nvidia cae y el Dow <Hi tone="up">sube</Hi></h1></Head>
      <Card tone="down" style={{ left: 72, top: 1110, width: 300, padding: "14px 20px" }}>
        <span className="lab"><Logo name="nvidia" h={34} style={{ marginRight: 10 }} />Nvidia</span><span className="num sm">−3,1 %</span>
      </Card>
      <Card tone="down" style={{ left: 392, top: 1110, width: 260, padding: "14px 20px" }}>
        <span className="lab">Nasdaq 100</span><span className="num sm">−0,61 %</span>
      </Card>
      <Card tone="up" style={{ left: 672, top: 1110, width: 258, padding: "14px 20px" }}>
        <span className="lab">Dow Jones</span><span className="num sm">+0,76 %</span>
      </Card>
      <Src>Los 30 valores del Dow: lo que cada uno le suma (verde) o le resta (rojo) hoy. Yahoo Finance y Market Hub, 2 dic., 18:07 h de España.</Src>
    </Frame>
  );
};
