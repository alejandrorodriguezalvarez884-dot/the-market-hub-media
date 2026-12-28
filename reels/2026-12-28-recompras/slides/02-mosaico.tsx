// The picture anyone has: a company cut into a hundred equal blocks; one of them, amber, is yours.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Ej, Floor, Frame, Head, Hi, Mosaic, World, between, cellAt, ease, glide, prog } from "./look/mosaico";

export default () => {
  const t = useSeconds();
  const u = useSay("uno"), p = useSay("ciento");
  const show = Math.round(100 * ease(prog(t, 0, 1.6)));
  const mine = 34, c = cellAt(mine);
  const cam = between({ rx: 58, rz: -28, x: 0, y: 0, z: -420, oy: 90 }, { rx: 54, rz: -8, x: 0, y: 0, z: -400, oy: 90 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={62} />
      <Mosaic mine={t >= u - 0.2 ? mine : -1} show={show} glow={ease(prog(t, u, 0.6))} />
      <Bill x={c.x + 26} y={c.y + 26} z={140} opacity={ease(prog(t, u, 0.5))}><span className="zt amb">Tu trozo</span></Bill>
    </World>}>
      <Head kick="Piensa en una empresa"><h1>Cien trozos, <Hi say="uno">uno es tuyo</Hi></h1></Head>
      <Card say={p} tone="key" style={{ left: 72, right: 150, top: 1200, padding: "16px 26px" }}>
        <Ej /> <span className="lab">Tu parte</span><span className="num mid">1 / 100 = <span className="y">1 %</span></span>
      </Card>
    </Frame>
  );
};
