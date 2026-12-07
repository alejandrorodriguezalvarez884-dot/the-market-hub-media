// Hook: Nvidia today, 130.59 $ at 18:06 in Spain (-5.9 % on Friday's 138.81 $), 45.4 % under its record close of
// 239.24 $ on 6 Oct 2026; back there takes +83.2 % (Yahoo Finance). The ridge of its closes since then stands from frame 0.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Logo, Ridge, Src, World, between, glide, prog } from "./look/pozo";
import { NVDA_DAILY } from "./look/pozo-data";

export default () => {
  const t = useSeconds();
  const ochenta = useSay("ochenta");
  const n = NVDA_DAILY.length;
  const cam = between({ rx: 64, rz: -8, x: 60, y: 0, z: -1650, oy: -70 }, { rx: 60, rz: -16, x: 140, y: 0, z: -1500, oy: -70 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground /><Ridge s={NVDA_DAILY} step={26} k={2} grow={0.5 + prog(t, 0, 1.2)} glass={prog(t, ochenta - 1.2, 0.8)}
      marks={[{ i: 0, text: "6 oct · 239,24 $", tone: "amb" }, { i: n - 1, text: "Hoy · 130,59 $", tone: "red" }]} /></World>}>
      <Head kick="Aprende · el drawdown"><h1><Logo name="nvidia" h={70} style={{ marginRight: 16 }} />Caer un 45, <Hi say="ochenta">subir un 83</Hi></h1></Head>
      <Card tone="down" style={{ left: 72, top: 1090, width: 420, padding: "16px 22px" }}>
        <span className="lab">Desde su máximo</span><span className="num mid">−45,4 %</span>
      </Card>
      <Card say="ochenta" tone="up" style={{ left: 512, top: 1090, width: 418, padding: "16px 22px" }}>
        <span className="lab">Para volver</span><span className="num mid">+83,2 %</span>
      </Card>
      <Src>Nvidia, cierres diarios desde el 6 de oct. de 2026 y precio a las 18:06 h de hoy (−5,9 % frente al viernes). Yahoo Finance.</Src>
    </Frame>
  );
};
