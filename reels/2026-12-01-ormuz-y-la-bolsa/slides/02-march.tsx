// March: WTI 67.02 $ (27 Feb) to 112.95 $ (7 Apr), +68.5 %; S&P 500 6,878.88 (27 Feb) to 6,343.72 (30 Mar), −7.8 %
// (Yahoo Finance). The effective closure of the strait: Fortune, 12 Mar 2026. Pillars: weekly closes.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Channel, Frame, Head, Hi, Over, Src, World, between, ease, glide, prog } from "./look/estrecho";

export default () => {
  const t = useSeconds();
  const oil = useSay("sesenta"), spx = useSay("cayó");
  const cam = between({ rx: 74, rz: -14, x: -1150, y: 0, z: -720, oy: 90 }, { rx: 72, rz: -24, x: -1180, y: 0, z: -640, oy: 90 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Channel upto={8 + 6 * prog(t, oil, 3)} lit={[8, 13]} spx={1} />
      <Over i={13} row="oil" opacity={ease(prog(t, oil + 2.5, 0.6))}>111,5 $<small>sem. 2 abr</small></Over></World>}>
      <Head kick="Marzo · el estrecho, cerrado" tone="amber"><h1>El crudo, <Hi say="ciento" tone="amber">de 67 a 113 $</Hi></h1></Head>
      <Card say={oil} tone="amber" style={{ left: 72, top: 1190, width: 430 }}>
        <span className="lab">Crudo, 27 feb – 7 abr</span>
        <span className="num sm">+68,5 %</span>
      </Card>
      <Card say={spx} tone="down" style={{ left: 530, top: 1190, width: 420 }}>
        <span className="lab">S&amp;P 500, a 30 mar</span>
        <span className="num sm">−7,8 %</span>
      </Card>
      <Src style={{ top: 1350 }}>Pilares: último cierre de cada semana. Arriba, el petróleo de Texas; bajo el agua, lo que el S&amp;P 500 está por debajo de su máximo. Yahoo Finance; el cierre del estrecho, Fortune.</Src>
    </Frame>
  );
};
