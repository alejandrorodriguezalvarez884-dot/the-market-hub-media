// Your block has not changed, but it is now one of ninety: 1.1 % instead of 1 %.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Ej, Floor, Frame, Head, Hi, Mosaic, Num, World, between, cellAt, ease, glide, prog } from "./look/mosaico";
import { OUT10 } from "./03-recompra";

export default () => {
  const t = useSeconds();
  const n = useSay("noventa"), c = useSay("coma");
  const mine = 34, m = cellAt(mine);
  const cam = between({ rx: 56, rz: 10, x: 0, y: 0, z: -380, oy: 90 }, { rx: 60, rz: -14, x: 0, y: 0, z: -340, oy: 90 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={62} />
      <Mosaic mine={mine} out={OUT10} lift={1} glow={ease(prog(t, c, 0.8))} />
      <Bill x={m.x + 26} y={m.y + 26} z={180} opacity={ease(prog(t, n, 0.5))}><span className="zt amb">1 de 90</span></Bill>
    </World>}>
      <Head kick="Tu parte"><h1>El mismo trozo, <Hi say="coma">más empresa</Hi></h1></Head>
      <Card say={c} tone="key" style={{ left: 72, right: 150, top: 1180, padding: "16px 26px" }}>
        <Ej /> <span className="lab">1 / 90</span><span className="num mid"><Num from={1} to={1.11} decimals={2} say={c} suffix=" %" className="y" /></span>
        <small style={{ color: "#b3a993" }}>antes, 1 %; sin poner un euro más</small>
      </Card>
    </Frame>
  );
};
