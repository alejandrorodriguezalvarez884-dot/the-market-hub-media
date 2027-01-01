// Why: NVIDIA said the split was "to make stock ownership more accessible to employees and investors" (22 May 2024);
// Investor.gov: companies often split "to make them more affordable". One whole share: 1,208.88 $ before, about 120 $ after.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Board, Card, Frame, Head, Hi, Pizza, Src, World, between, ease, glide, prog, sliceAt } from "./look/pizza";

export default () => {
  const t = useSeconds();
  const p = useSay("precio");
  const lift = 90 * ease(prog(t, p - 0.2, 0.9));
  const [x, y] = sliceAt(0, 10, 400, 0.66, 20);
  const cam = between({ rx: 56, rz: -20, x: 0, y: 0, z: -780, oy: -30 }, { rx: 52, rz: 6, x: 60, y: -60, z: -700, oy: -30 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}>
      <Board />
      <Pizza n={10} gap={20} pick={0} lift={lift} />
      <Bill x={x} y={y} z={80 + lift} opacity={ease(prog(t, p, 0.5))}><span className="zt amb">Una entera<small>cuesta menos</small></span></Bill>
    </World>}>
      <Head kick="¿Para qué?"><h1>Una acción entera, <Hi say="menos">más a mano</Hi></h1></Head>
      <Card say={0.6} style={{ left: 72, right: 150, top: 1210, padding: "18px 26px" }}>
        <span className="lab">Lo que dijo NVIDIA</span>
        <b style={{ fontSize: 34, lineHeight: 1.2 }}>«Que tener acciones sea más accesible para empleados e inversores»</b>
      </Card>
      <Src style={{ top: 1410 }}>NVIDIA, 22 de mayo de 2024 (traducido). Investor.gov (SEC): se suele hacer para que las acciones sean más asequibles.</Src>
    </Frame>
  );
};
