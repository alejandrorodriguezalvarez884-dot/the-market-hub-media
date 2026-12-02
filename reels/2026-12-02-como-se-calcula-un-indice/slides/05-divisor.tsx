// The divisor: the thirty closes of 1 Dec add up to 8,569.78 $; divided by 0.16825 they give the Dow's close,
// 50,935 points; so 1 $ on any of them is 5.94 points (Yahoo Finance; Wikipedia gives the same divisor since 29 Jun).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Num, Row, Src, World, between, glide, prog } from "./look/bascula";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 62, rz: -22, x: -60, y: 0, z: -1350, oy: -20 }, { rx: 62, rz: -14, x: 60, y: 0, z: -1300, oy: -20 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground /><Row as={0} grow={prog(t, 0, 2.2)} /></World>}>
      <Head kick="Dow Jones · 30 precios"><h1>La suma, entre <Hi say="cero">0,168</Hi></h1></Head>
      <Card say="suma" style={{ left: 72, top: 1110, width: 420, padding: "14px 22px" }}>
        <span className="lab">Suma · cierre 1 dic.</span><Num to={8569.78} decimals={2} suffix=" $" say="suma" className="num sm" /><small>÷ 0,16825 = 50.935 puntos</small>
      </Card>
      <Card say="dólar" tone="amber" style={{ left: 512, top: 1110, width: 418, padding: "14px 22px" }}>
        <span className="lab">Cada dólar</span><span className="num sm">5,94 puntos</span><small>de cualquiera de las 30</small>
      </Card>
      <Src>Una torre por valor, alta como su cierre del 1 dic. Yahoo Finance; el divisor, también en Wikipedia desde el 29 jun. 2026.</Src>
    </Frame>
  );
};
