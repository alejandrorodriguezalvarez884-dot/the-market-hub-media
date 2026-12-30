// The S&P 500 as the liners: about 500 large US companies; the fund that copies it, IVV, holds 505 (iShares, 29 Dec 2026).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Float, Frame, Head, Hi, Liner, Src, Water, World, between, ease, glide, prog } from "./look/puerto";

const ROW: [number, number][] = [[-260, -420], [-260, -200], [-260, 20], [-260, 240], [180, -310], [180, -90], [180, 130], [180, 350]];
export default () => {
  const t = useSeconds();
  const f = useSay("Unidos");
  const cam = between({ rx: 56, rz: -20, x: -40, y: 0, z: -1000, oy: 170 }, { rx: 60, rz: -4, x: -40, y: 0, z: -980, oy: 170 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}>
      <Water amp={0.8} />
      {ROW.map(([x, y], i) => ease(prog(t, i * 0.15, 0.6)) > 0.01 &&
        <Float key={i} x={x} y={y} resp={0.12} seed={i}><Liner /></Float>)}
      <Bill x={-40} y={0} z={230}><span className="zt blue">S&amp;P 500</span></Bill>
    </World>}>
      <Head kick="Las grandes"><h1>S&amp;P 500: <Hi say="quinientas">500 grandes</Hi> empresas de EE. UU.</h1></Head>
      <Card say={f} tone="key" style={{ left: 72, right: 150, top: 1180, padding: "14px 26px" }}>
        <div className="line"><span>Valores en el fondo IVV, que lo copia</span><b className="y">505</b></div>
      </Card>
      <Src>iShares (BlackRock), fondo IVV, a 29 de diciembre de 2026.</Src>
    </Frame>
  );
};
