// The made-up village: 100 people who want to work, 5 looking: 5 %. Two stop looking and no longer count: 3 of 98,
// 3.06 %, with no new job. Marked "Ejemplo".
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Ej, Frame, Ground, Head, Hi, Village, World, between, glide, prog } from "./look/barrio";

export default () => {
  const t = useSeconds();
  const cinco = useSay("cinco"), dejan = useSay("dejan"), baja = useSay("baja");
  const cam = between({ rx: 52, rz: -18, x: 0, y: 0, z: -480, oy: 60 }, { rx: 56, rz: -26, x: 0, y: 120, z: -560, oy: 60 }, glide(prog(t, dejan - 0.5, 2.2)));
  return (
    <Frame world={<World cam={cam}><Ground /><Village grow={prog(t, 0.2, 1.4)} look={prog(t, cinco - 0.2, 0.3)} leave={prog(t, dejan, 1.6)} /></World>}>
      <Head kick="Un pueblo de cien"><h1 className="mid">Dejar de buscar también <Hi say="baja">baja el paro</Hi></h1></Head>
      <Card say="cinco" style={{ left: 72, top: 1100, width: 420, padding: "16px 22px" }}>
        <Ej /><span className="lab">5 de 100 buscan</span><span className="num sm">5 %</span>
      </Card>
      <Card say={baja - 0.1} tone="amber" style={{ left: 512, top: 1100, width: 418, padding: "16px 22px" }}>
        <Ej /><span className="lab">3 de 98 buscan</span><span className="num sm">3,1 %</span>
      </Card>
    </Frame>
  );
};
