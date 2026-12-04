// The household survey: about 60,000 households, who works and who looks for work without finding it; the unemployment
// rate comes from it (BLS, technical note).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Frame, Ground, Head, Hi, Houses, Offices, OX, HX, Src, World, between, glide, prog } from "./look/barrio";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 58, rz: -34, x: OX, y: 0, z: -820, oy: 80 }, { rx: 60, rz: -18, x: HX, y: 0, z: -760, oy: 80 }, glide(prog(t, 0, 2.6)));
  return (
    <Frame world={<World cam={cam}><Ground />
      <Offices lit={1} dim={0.6} /><Houses lit={prog(t, 1.2, 3)} />
      <Bill x={OX} y={-150} z={430}><span className="zt soft">Empresas</span></Bill>
      <Bill x={HX} y={-150} z={150}><span className="zt amb">Hogares</span></Bill>
    </World>}>
      <Head kick="Encuesta 2 · los hogares"><h1 className="mid">Quién trabaja y quién <Hi say="busca">busca</Hi></h1></Head>
      <Card say="sesenta" style={{ left: 72, top: 1090, width: 400, padding: "16px 22px" }}>
        <span className="lab">Preguntan a</span><span className="num sm">60.000</span><small>hogares</small>
      </Card>
      <Card say="tasa" tone="amber" style={{ left: 492, top: 1090, width: 438, padding: "16px 22px" }}>
        <span className="lab">De aquí sale</span><b style={{ fontSize: 44, lineHeight: 1.1 }}>La tasa de paro</b>
      </Card>
      <Src>BLS, nota técnica del informe de empleo de EE. UU. (Employment Situation), noviembre de 2026.</Src>
    </Frame>
  );
};
