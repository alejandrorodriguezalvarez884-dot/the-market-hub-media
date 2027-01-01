// The example: the same pizza cut in four and then in eight; the slices change, the pizza does not.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Board, Card, Ej, Frame, Head, Hi, Pizza, World, between, ease, glide, prog } from "./look/pizza";

export default () => {
  const t = useSeconds();
  const c = useSay("cuatro"), o = useSay("ocho");
  const n = t < c - 0.1 ? 1 : t < o - 0.1 ? 4 : 8;
  const gap = n === 1 ? 0 : 14 * ease(prog(t, n === 4 ? c : o, 0.6));
  const cam = between({ rx: 48, rz: -8, x: 0, y: 0, z: -760, oy: -30 }, { rx: 56, rz: 12, x: 0, y: 0, z: -720, oy: -30 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}>
      <Board />
      <Pizza n={n} gap={gap} />
      <Bill x={0} y={0} z={200} opacity={n > 1 ? 1 : 0}><span className="zt amb">{n} porciones</span></Bill>
    </World>}>
      <Head kick="Una pizza"><h1>Más porciones, <Hi say="misma">la misma pizza</Hi></h1></Head>
      <Card say={o} style={{ left: 72, right: 150, top: 1210, padding: "18px 26px" }}>
        <Ej />
        <div className="line"><span>En 4 o en 8</span><b>misma pizza</b></div>
        <div className="line"><span>Lo que cambia</span><b className="y">las porciones</b></div>
      </Card>
    </Frame>
  );
};
