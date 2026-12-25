// The picture anyone has: a cake, a slice cut and carried away on a plate. The cake is smaller; nothing is lost.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Cake, Card, Ej, Floor, Frame, Head, Hi, Plate, World, between, ease, glide, prog } from "./look/tarta";

export default () => {
  const t = useSeconds();
  const p = useSay("porción"), s = useSay("pequeña"), y = useSay("tuya");
  const out = glide(prog(t, p, 1.6));
  const cam = between({ rx: 62, rz: -24, x: 220, y: 40, z: -260, oy: 150 }, { rx: 58, rz: 8, x: 220, y: 60, z: -300, oy: 150 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={60} />
      <Cake cut={7} out={out} dx={330} dy={170} />
      <Plate x={330 + 65} y={65 + 170} opacity={ease(prog(t, p - 0.5, 0.5))} />
      <Bill x={-60} y={-80} z={180} opacity={ease(prog(t, s, 0.5))}><span className="zt soft">Queda 7/8</span></Bill>
      <Bill x={395} y={235} z={180} opacity={ease(prog(t, y, 0.5))}><span className="zt amb">Tu porción: 1/8</span></Bill>
    </World>}>
      <Head kick="Piensa en una tarta"><h1>Una porción <Hi say="perdido">no se pierde</Hi></h1></Head>
      <Card say={y} tone="key" style={{ left: 72, right: 150, top: 1200, padding: "16px 26px" }}>
        <Ej /> La tarta, <b>7/8</b>. Tu plato, <b>1/8</b>. Juntos, <b>la tarta entera</b>.
      </Card>
    </Frame>
  );
};
