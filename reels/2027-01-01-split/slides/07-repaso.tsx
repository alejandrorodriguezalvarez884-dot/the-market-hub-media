// The recap: a split changes how many slices there are and the price of each, not the size of the pizza.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Board, Card, Frame, Head, Hi, Pizza, World, between, glide, prog } from "./look/pizza";

export default () => {
  const t = useSeconds();
  const p = useSay("porciones"), z = useSay("tamaño");
  const n = t < p ? 4 : 10;
  const cam = between({ rx: 54, rz: -6, x: 0, y: 0, z: -800, oy: -30 }, { rx: 50, rz: 10, x: 0, y: 0, z: -800, oy: -30 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Board /><Pizza n={n} gap={12} /></World>}>
      <Head kick="Repaso"><h1>Cambian las porciones, <Hi say="tamaño">no la pizza</Hi></h1></Head>
      <Card say={p} style={{ left: 72, right: 150, top: 1210, padding: "18px 26px" }}>
        <div className="line"><span>Cambia</span><b>cuántas acciones y su precio</b></div>
        <div className="line" style={{ opacity: t >= z - 0.3 ? 1 : 0.25 }}><span>No cambia</span><b className="y">lo que vale la empresa</b></div>
      </Card>
    </Frame>
  );
};
