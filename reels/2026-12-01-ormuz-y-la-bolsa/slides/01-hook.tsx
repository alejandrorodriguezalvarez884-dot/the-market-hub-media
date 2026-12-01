// Hook: three tankers hit mines leaving Hormuz (Iran's Revolutionary Guards, via Reuters/RTÉ, 1 Dec 2026);
// WTI 86.50 $ at 17:56 Madrid, +5.0 % on Monday's 82.40 $; S&P 500 7,398.33 at 18:06, +0.7 % (Yahoo Finance).
// Readable without sound from frame 0: the headline, both figures, the tankers and the last weeks.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Channel, Frame, Head, Hi, Src, Tankers, World, between, glide, prog } from "./look/estrecho";

export default () => {
  const t = useSeconds();
  const spx = useSay("S&P");
  const cam = between({ rx: 76, rz: -22, x: 120, y: 0, z: -700, oy: 100 }, { rx: 74, rz: -32, x: 60, y: 0, z: -620, oy: 100 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Channel /><Tankers p={glide(prog(t, 0, 10))} /></World>}>
      <Head kick="Ormuz · martes 1 de diciembre" tone="amber"><h1>Minas en Ormuz, y <Hi tone="ice">la bolsa sube</Hi></h1></Head>
      <Card tone="amber" style={{ left: 72, top: 1170, width: 440 }}>
        <span className="lab">Petróleo de Texas</span>
        <span className="num sm">+5,0 %</span>
        <small>86,50 $ · 17:56</small>
      </Card>
      <Card tone="ice" style={{ left: 540, top: 1170, width: 400 }}>
        <span className="lab">S&amp;P 500</span>
        <span className="num sm">+0,7 %</span>
        <small>7.398 · 18:06</small>
      </Card>
      <Src style={{ top: 1350 }}>Frente al cierre del lunes, hora de España. Yahoo Finance. Las minas: Guardia Revolucionaria de Irán, vía Reuters.</Src>
    </Frame>
  );
};
