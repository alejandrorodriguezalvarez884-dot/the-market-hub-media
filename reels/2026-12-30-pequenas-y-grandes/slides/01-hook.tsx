// The hook: today the Russell 2000 falls more than twice as much as the S&P 500 (Yahoo Finance, 18:06 in Spain). The harbour
// stands from frame 0, the swell rolls, the boats pitch and the liners barely move; each fleet carries today's figure.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Frame, Harbour, Head, Hi, Src, Water, World, between, glide, prog } from "./look/puerto";

export default () => {
  const t = useSeconds();
  const r = useSay("Russell"), s = useSay("décimas");
  const cam = between({ rx: 56, rz: -8, x: -80, y: 0, z: -1500, oy: 120 }, { rx: 54, rz: 4, x: -40, y: 0, z: -1500, oy: 120 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}>
      <Water />
      <Harbour boats={40} amp={1.2} />
      <Bill x={-560} y={0} z={200}><span className="dl"><b className="r">−0,65 %</b><span>S&amp;P 500 · las grandes</span></span></Bill>
      <Bill x={460} y={-120} z={200}><span className="dl"><b className="r">−1,43 %</b><span>Russell 2000 · las pequeñas</span></span></Bill>
    </World>}>
      <Head kick="Wall Street hoy · 18:06"><h1>Las pequeñas caen <Hi tone="down">más del doble</Hi></h1></Head>
      <Card say={r} tone="key" style={{ left: 72, right: 150, top: 1150, padding: "14px 26px" }}>
        <div className="line"><span>Russell 2000</span><b className="down">−1,43 %</b></div>
        {t >= s - 0.4 && <div className="line"><span>S&amp;P 500</span><b className="down">−0,65 %</b></div>}
      </Card>
      <Src>Russell 2000 y S&amp;P 500 a las 18:06 de España, frente al cierre del martes 29. Yahoo Finance.</Src>
    </Frame>
  );
};
