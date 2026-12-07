// The staircase: what is lost against what it takes to get back, G = L / (100 - L): -10 -> +11.1, -20 -> +25,
// -50 -> +100, -80 -> +400 (arithmetic).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Pairs, Src, World, between, glide, prog } from "./look/pozo";

export default () => {
  const t = useSeconds();
  const honda = useSay("honda"), veinte = useSay("veinte"), ochenta = useSay("ochenta");
  const cam = between({ rx: 62, rz: -6, x: -80, y: 0, z: -1050, oy: 60 }, { rx: 60, rz: -14, x: 60, y: 0, z: -1120, oy: 60 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground /><Pairs grow={[prog(t, honda - 0.6, 1.2), prog(t, veinte - 0.3, 1.2), prog(t, honda + 0.2, 1.4), prog(t, ochenta - 0.3, 1.6)]} /></World>}>
      <Head kick="La escalera"><h1 className="mid">Cuanto más honda, <Hi say="escalera">más larga</Hi></h1></Head>
      <Card say="queda" tone="key" style={{ left: 72, top: 1130, width: 858, padding: "16px 24px" }}>
        <b style={{ fontSize: 34 }}>La subida se mide sobre lo que queda.</b> En rojo, lo que se pierde; en verde, lo que hay que subir para volver. En %.
      </Card>
      <Src>Cálculo: subida necesaria = caída / (100 − caída).</Src>
    </Frame>
  );
};
