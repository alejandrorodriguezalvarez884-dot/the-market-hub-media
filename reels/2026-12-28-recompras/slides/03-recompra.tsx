// The buyback: the company pays cash for ten of its own blocks and retires them; they rise off the square into the bin.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Bin, Card, Ej, Floor, Frame, Head, Hi, Mosaic, World, between, ease, glide, prog } from "./look/mosaico";

export const OUT10 = [9, 18, 27, 40, 51, 63, 72, 86, 95, 99];
export default () => {
  const t = useSeconds();
  const r = useSay("retira"), d = useSay("diez"), n = useSay("noventa");
  const lift = glide(prog(t, r - 0.3, 2.0));
  const cam = between({ rx: 58, rz: -10, x: 200, y: 0, z: -560, oy: 90 }, { rx: 56, rz: 6, x: 240, y: 0, z: -580, oy: 90 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={62} />
      <Mosaic mine={34} out={OUT10} lift={lift} bx={560} by={-20} />
      <Bin x={560} y={0} opacity={ease(prog(t, r - 1, 0.6))} />
      <Bill x={560} y={0} z={230} opacity={ease(prog(t, r, 0.5))}><span className="zt">Retiradas</span></Bill>
    </World>}>
      <Head kick="Una recompra"><h1>La empresa <Hi say="propias">compra las suyas</Hi></h1></Head>
      <Card say={d} tone="key" style={{ left: 72, right: 150, top: 1200, padding: "14px 26px" }}>
        <Ej /> <div className="line"><span>Retira</span><b className="y">10</b></div>
        {t >= n - 0.2 && <div className="line"><span>Quedan</span><b>90</b></div>}
      </Card>
    </Frame>
  );
};
