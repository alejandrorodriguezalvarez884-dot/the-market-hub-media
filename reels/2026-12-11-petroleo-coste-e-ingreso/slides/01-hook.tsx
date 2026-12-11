// Hook: oil falls more than 5 % and the airlines rise more than 10 %, from frame 0: the barrel (West Texas, 77.39 $, down
// on 81.91 $ yesterday, Yahoo Finance at 17:57 in Spain) with Exxon and Chevron sinking on one side and United and Alaska
// rising on the other (Yahoo Finance, 18:07 in Spain).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Barrel, Card, Frame, Ground, Head, Hi, Movers, Sides, Src, World, between, glide, mix, prog } from "./look/barril";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 60, rz: -10, x: 0, y: 0, z: -1900, oy: 260 }, { rx: 58, rz: 6, x: 0, y: 0, z: -1800, oy: 260 }, glide(prog(t, 0, 9)));
  const fall = glide(prog(t, 0.2, 1.6));
  return (
    <Frame world={<World cam={cam}><Ground /><Sides tags={0} /><Barrel price={mix(81.91, 77.39, fall)} ghost={81.91} label={`−${(5.52 * fall).toFixed(1).replace(".", ",")} %`} tone="r" />
      <Movers items={[{ x: -720, v: -5.2, name: "Exxon", grow: 0.6 + prog(t, 0, 1) }, { x: -420, v: -5.2, name: "Chevron", grow: 0.6 + prog(t, 0.1, 1) }, { x: 420, v: 11.0, name: "United", grow: 0.6 + prog(t, 0.2, 1) }, { x: 720, v: 12.8, name: "Alaska", grow: 0.6 + prog(t, 0.3, 1) }]} /></World>}>
      <Head kick="Aprende · el petróleo"><h1>El petróleo <Hi tone="down">cae</Hi>, los aviones <Hi tone="up">suben</Hi></h1></Head>
      <Card tone="down" style={{ left: 72, top: 1150, width: 420, padding: "16px 22px" }}>
        <span className="lab">Barril de Texas</span><span className="num sm">−5,5 %</span>
      </Card>
      <Card say="aerolíneas" tone="up" style={{ left: 512, top: 1150, width: 418, padding: "16px 22px" }}>
        <span className="lab">United Airlines</span><span className="num sm">+11,0 %</span>
      </Card>
      <Src>Hoy, 11 de diciembre: el barril, a las 17:57 h; las acciones, a las 18:07 h. Yahoo Finance.</Src>
    </Frame>
  );
};
