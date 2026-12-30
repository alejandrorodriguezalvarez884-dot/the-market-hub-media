// The example: a liner and a small boat, the same wave; the liner barely moves, the boat rises and falls.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Boat, Card, Ej, Float, Frame, Head, Hi, Liner, Water, World, between, ease, glide, prog } from "./look/puerto";

export default () => {
  const t = useSeconds();
  const b = useSay("barca"), o = useSay("ola");
  const amp = 0.25 + 1.1 * ease(prog(t, o - 0.2, 1.0));
  const cam = between({ rx: 66, rz: -6, x: 0, y: 0, z: -520, oy: 160 }, { rx: 70, rz: 8, x: 40, y: 0, z: -560, oy: 160 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}>
      <Water amp={amp} />
      <Float x={-220} y={0} resp={0.12} amp={amp}><Liner /></Float>
      {t >= b - 0.3 && <Float x={300} y={10} resp={1} amp={amp}><Boat len={220} beam={90} /></Float>}
      <Bill x={-220} y={0} z={210}><span className="zt blue">Trasatlántico</span></Bill>
      <Bill x={300} y={0} z={150} opacity={ease(prog(t, b, 0.4))}><span className="zt amb">Barca</span></Bill>
    </World>}>
      <Head kick="Un puerto"><h1>La misma ola, <Hi say="sube">otro vaivén</Hi></h1></Head>
      <Card say={o} style={{ left: 72, right: 150, top: 1130, padding: "18px 26px" }}>
        <Ej />
        <div className="line"><span>El barco</span><b>apenas se mueve</b></div>
        <div className="line"><span>La barca</span><b className="y">sube y baja</b></div>
      </Card>
    </Frame>
  );
};
