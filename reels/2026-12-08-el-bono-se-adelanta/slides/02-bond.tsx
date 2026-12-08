// The 10-year yield: 3.962 % on 27 Feb (2026 low) to 5.311 % on 5 Oct (2026 high), +1.35 points
// (Yahoo Finance, ^TNX, daily closes). Pillars: the last close of each week.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Dam, Frame, Head, Hi, Over, Src, World, between, ease, glide, prog } from "./look/presa";

export default () => {
  const t = useSeconds();
  const oct = useSay("octubre"), pts = useSay("punto");
  const cam = between({ rx: 72, rz: -18, x: -1150, y: 0, z: -600, oy: 150 }, { rx: 70, rz: -30, x: -380, y: 0, z: -560, oy: 150 }, glide(prog(t, 0.5, 7)));
  return (
    <Frame world={<World cam={cam}><Dam upto={9 + 31 * prog(t, 0.6, oct - 0.4)} lit={[8, 39]} bill={0.35} water={0.5} />
      <Over i={8} row="bond">3,96 %<small>27 feb</small></Over>
      <Over i={39} row="bond" opacity={ease(prog(t, oct, 0.6))}>5,28 %<small>sem. 2 oct</small></Over></World>}>
      <Head kick="El bono a 10 años en 2026" tone="amber"><h1>De menos de 4 <Hi say="treinta" tone="amber">a más de 5 %</Hi></h1></Head>
      <Card tone="amber" style={{ left: 72, top: 1160, width: 410 }}>
        <span className="lab">27 feb · 5 oct</span>
        <span className="num sm">3,96 → 5,31</span>
      </Card>
      <Card say={pts} tone="amber" style={{ left: 510, top: 1160, width: 440 }}>
        <span className="lab">En siete meses</span>
        <span className="num sm">+1,35 puntos</span>
      </Card>
      <Src style={{ top: 1360 }}>Cierres diarios: el más bajo y el más alto de 2026. Pilares: último cierre de cada semana, desde el 3 %. Yahoo Finance (^TNX).</Src>
    </Frame>
  );
};
