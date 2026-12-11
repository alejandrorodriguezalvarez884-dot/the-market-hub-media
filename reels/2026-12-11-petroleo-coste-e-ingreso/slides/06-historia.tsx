// The other way round: from 31 Dec 2021 to 8 Mar 2022 (the highest close of West Texas that year, 123.70 $), the barrel
// +64.5 %, Exxon +43.5 %, United −26.4 % (Yahoo Finance, daily closes; our calculation).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Barrel, Card, Frame, Ground, Head, Hi, Movers, Sides, Src, World, between, glide, mix, prog } from "./look/barril";

export default () => {
  const t = useSeconds();
  const sub = useSay("sesenta"), ex = useSay("Exxon"), un = useSay("United");
  const cam = between({ rx: 58, rz: -12, x: 0, y: 0, z: -2100, oy: 330 }, { rx: 56, rz: 10, x: 0, y: 0, z: -2000, oy: 330 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}><Ground /><Sides tags={0} /><Barrel price={mix(75.21, 123.7, glide(prog(t, sub - 0.4, 1.8)))} label={`+${(64.5 * glide(prog(t, sub - 0.4, 1.8))).toFixed(1).replace(".", ",")} %`} />
      <Movers k={14} items={[{ x: -620, v: 43.5, name: "Exxon", grow: prog(t, ex - 0.2, 1) }, { x: 620, v: -26.4, name: "United", grow: prog(t, un - 0.2, 1) }]} /></World>}>
      <Head kick="31 dic. 2021 – 8 mar. 2022"><h1 className="mid">En 2022, <Hi say="revés">al revés</Hi></h1></Head>
      <Card say="ciento" tone="amber" style={{ left: 72, top: 1150, width: 420, padding: "16px 22px" }}>
        <span className="lab">Barril de Texas</span><span className="num sm">123,70 $</span><small>De 75,21 $, +64,5 %</small>
      </Card>
      <Card say="perdió" style={{ left: 512, top: 1150, width: 418, padding: "16px 22px" }}>
        <span className="lab">S&amp;P 500, igual periodo</span><span className="num sm">−12,5 %</span>
      </Card>
      <Src>Precios de cierre del 31 de diciembre de 2021 y del 8 de marzo de 2022, el cierre más alto del barril de Texas ese año. Yahoo Finance; cálculo nuestro.</Src>
    </Frame>
  );
};
