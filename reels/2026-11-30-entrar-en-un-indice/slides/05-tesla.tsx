// Tesla, 2020: on Monday 16 Nov S&P Dow Jones Indices announced it would join the S&P 500 before the open of 21 Dec
// (Al Jazeera). From the close of 16 Nov (136.03 $) to its last day outside, 18 Dec (231.67 $): +70.3 %
// (Yahoo Finance daily closes, adjusted for the 2022 split).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Closes, Frame, Ground, Head, Hi, Level, Logo, Num, Src, TSLA, World, between, ease, glide, prog } from "./look/foto";

export default () => {
  const t = useSeconds();
  const subio = useSay("subio");
  const cam = between({ rx: 60, rz: -22, x: -260, y: 0, z: -1000, oy: 100 }, { rx: 62, rz: -34, x: 160, y: 0, z: -1000, oy: 100 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Ground /><Closes s={TSLA} grow={prog(t, 0.5, 5)} hi={[0, 23]} red={[]} dim={0.75} /><Level s={TSLA} p={136.03} tone="amber" opacity={ease(prog(t, subio, 0.8))} /></World>}>
      <Head kick="Ya pasó · 2020"><h1 className="mid"><Logo name="tesla" h={70} style={{ marginRight: 16 }} />Tesla entra en el <Hi say="S&P">S&P 500</Hi></h1></Head>
      <Card say="dieciseis" style={{ left: 72, top: 1120, width: 410, padding: "14px 22px" }}>
        <span className="lab">16 nov. 2020</span><span style={{ display: "block", fontSize: 30 }}>S&P anuncia que entra; cierre, <b>136,03 $</b></span>
      </Card>
      <Card say="subio" tone="up" style={{ left: 502, top: 1120, width: 428, padding: "14px 22px" }}>
        <span className="lab">Hasta el 18 dic.</span><Num to={70.3} decimals={1} prefix="+" suffix=" %" say="subio" className="num sm" /><small>cierre: 231,67 $</small>
      </Card>
      <Src>Tesla (TSLA), un bloque por sesión del 16 nov. al 21 dic. de 2020, ajustado al split de 2022; la altura empieza en 120 $. Yahoo Finance. Anuncio: Al Jazeera, 16 nov. 2020.</Src>
    </Frame>
  );
};
