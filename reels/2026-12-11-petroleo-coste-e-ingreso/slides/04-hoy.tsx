// Today, whole: West Texas at 77.39 $ (Yahoo Finance, 17:57 in Spain); Exxon −5.2 %, Chevron −5.2 %, United +11.0 %,
// Alaska +12.8 % (Yahoo Finance, 18:07 in Spain).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Barrel, Card, Frame, Ground, Head, Hi, Movers, Sides, Src, World, between, glide, prog } from "./look/barril";

export default () => {
  const t = useSeconds();
  const ex = useSay("Exxon"), un = useSay("United"), al = useSay("Alaska");
  const cam = between({ rx: 62, rz: 8, x: -120, y: 0, z: -1900, oy: 180 }, { rx: 60, rz: -8, x: 120, y: 0, z: -1900, oy: 180 }, glide(prog(t, ex - 0.4, al - ex + 1.2)));
  return (
    <Frame world={<World cam={cam}><Ground /><Sides /><Barrel price={77.39} />
      <Movers items={[{ x: -720, v: -5.2, name: "Exxon", grow: prog(t, ex - 0.2, 0.9) }, { x: -420, v: -5.2, name: "Chevron", grow: prog(t, ex + 0.3, 0.9) }, { x: 420, v: 11.0, name: "United", grow: prog(t, un - 0.2, 0.9) }, { x: 720, v: 12.8, name: "Alaska", grow: prog(t, al - 0.2, 0.9) }]} /></World>}>
      <Head kick="Hoy, a las 18:07 h"><h1>La bolsa, <Hi say="entero">partida en dos</Hi></h1></Head>
      <Card say="Texas" tone="key" style={{ left: 72, top: 1150, width: 858, padding: "16px 22px" }}>
        <div className="two"><span><span className="lab">Barril de Texas</span><span className="num sm">77,39 $</span></span><span><span className="lab">Fondo de energía XLE</span><span className="num sm" style={{ color: "#ef6a55" }}>−4,2 %</span></span></div>
      </Card>
      <Src>Petróleo de Texas a las 17:57 h; Exxon Mobil, Chevron, United Airlines, Alaska Air y XLE a las 18:07 h. Yahoo Finance.</Src>
    </Frame>
  );
};
