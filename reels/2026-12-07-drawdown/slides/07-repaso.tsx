// Recap: the drawdown is measured from the peak; getting out takes more than the fall. The staircase again, -50 lit.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Pairs, World, between, glide, prog } from "./look/pozo";

export default () => {
  const t = useSeconds();
  const salir = useSay("salir");
  const cam = between({ rx: 58, rz: 12, x: 80, y: 0, z: -1150, oy: 60 }, { rx: 62, rz: 4, x: 0, y: 0, z: -1080, oy: 60 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<World cam={cam}><Ground /><Pairs hi={2} /></World>}>
      <Head kick="Repaso"><h1 className="mid">Salir cuesta <Hi say="salir">más que caer</Hi></h1></Head>
      <Card say="máximo" style={{ left: 72, top: 1130, width: 420, padding: "16px 22px" }}>
        <span className="lab">Se mide</span><b style={{ fontSize: 36, lineHeight: 1.15 }}>Desde el máximo</b>
      </Card>
      <Card say={salir} tone="amber" style={{ left: 512, top: 1130, width: 418, padding: "16px 22px" }}>
        <span className="lab">Tras −50 %</span><span className="num sm">+100 %</span>
      </Card>
    </Frame>
  );
};
