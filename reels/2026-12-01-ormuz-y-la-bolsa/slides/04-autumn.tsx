// Autumn: S&P 500 7,818.93 (6 Oct, highest close of 2026) to 6,910.40 (20 Nov), −11.6 %; WTI 89.44 $ to 83.98 $, −6.1 % (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Channel, Frame, Head, Hi, Over, Src, World, between, ease, glide, prog } from "./look/estrecho";

export default () => {
  const t = useSeconds();
  const oil = useSay("petróleo");
  const cam = between({ rx: 70, rz: -36, x: -150, y: 40, z: -520, oy: 10 }, { rx: 68, rz: -24, x: -120, y: 60, z: -460, oy: 10 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Channel lit={[40, 46]} />
      <Over i={46} row="spx" opacity={ease(prog(t, 0.8, 0.6))}>−11,6 %<small>20 nov</small></Over></World>}>
      <Head kick="Otoño · la caída"><h1>Cae la bolsa, y <Hi say="petróleo" tone="amber">el crudo baja</Hi></h1></Head>
      <Card tone="down" style={{ left: 72, top: 1190, width: 430 }}>
        <span className="lab">S&amp;P 500</span>
        <span className="num sm">−11,6 %</span>
      </Card>
      <Card say={oil} tone="amber" style={{ left: 530, top: 1190, width: 420 }}>
        <span className="lab">Crudo</span>
        <span className="num sm">−6,1 %</span>
      </Card>
      <Src style={{ top: 1350 }}>Del 6 de octubre, el cierre más alto del S&amp;P 500 en 2026, al 20 de noviembre. Yahoo Finance.</Src>
    </Frame>
  );
};
