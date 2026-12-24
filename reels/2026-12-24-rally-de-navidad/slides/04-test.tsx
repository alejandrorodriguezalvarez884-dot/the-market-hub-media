// The test: the Almanac reads it as an indicator ("If Santa Claus should fail to call, bears may come
// to Broad and Wall", Jeff Hirsch, 24 Dec 2026). After the 17 Christmases that failed (with a whole
// year after), the next year rose 12 times; after the 58 that came, 43 (Yahoo Finance, computed here).
// A cube a year in two piles: green, the following year rose; red, it fell.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Decades, Frame, Ground, Head, Hi, Piles, Pillars, Sign, Snow, Src, Tag, World, YearTag, between, clamp, ease, glide, gx, gy, gz, pileTop, prog, PILES, TODAY } from "./look/nieve";

export default () => {
  const t = useSeconds();
  const fall = useSay("diecisiete"), came = useSay("llegaron"), same = useSay("Casi");
  const cam = between({ rx: 50, rz: -28, x: -40, y: 60, z: -1250, oy: -90 }, { rx: 60, rz: -18, x: 1400, y: 40, z: -640, oy: -70 }, glide(prog(t, 0.3, 3)));
  return (
    <Frame world={<><World cam={cam}><Ground><Decades opacity={0.6} /><Pillars only={[]} dim={ease(prog(t, 0, 2))} today={0} />
      <Piles grow={clamp((t - fall) / 1.6)} second={clamp((t - came) / 2)} /></Ground>
      <Tag x={PILES[0].x} z={pileTop(0) + 30} tone="red" opacity={ease(prog(t, fall, 0.5))} small>12 de 17 suben</Tag>
      <Tag x={PILES[1].x} z={pileTop(1) + 30} tone="grn" opacity={ease(prog(t, came + 1, 0.5))} small>43 de 58 suben</Tag></World><Snow n={40} /></>}>
      <Head kick="Y el año siguiente"><h1>¿Avisa del <Hi say="osos" tone="ice">año que viene</Hi>?</h1></Head>
      <Card gone={fall} tone="key" style={{ left: 72, top: 1070, width: 860 }}>
        <span className="lab">Stock Trader's Almanac</span>
        <span className="serif" style={{ fontSize: 36, lineHeight: 1.2 }}>«If Santa Claus should fail to call, <b>bears may come to Broad and Wall</b>»</span>
        <small>Si Santa Claus no llega, pueden venir los osos (las caídas)</small>
      </Card>
      <Card say={fall} tone="down" style={{ left: 72, top: 1070, width: 440 }}>
        <span className="lab">Tras una Navidad en rojo</span>
        <span className="num sm">7 de 10</span>
        <small>años siguientes al alza (12 de 17)</small>
      </Card>
      <Card say={came} tone="up" style={{ left: 540, top: 1070, width: 440 }}>
        <span className="lab">Tras una en verde</span>
        <span className="num sm">3 de 4</span>
        <small>al alza (43 de 58)</small>
      </Card>
      <Src>Cada cubo, un año: verde, el S&amp;P 500 acabó el año siguiente al alza; rojo, a la baja. De 1950 a 2025. Cierres de Yahoo Finance; cálculo de Market Hub.</Src>
    </Frame>
  );
};
