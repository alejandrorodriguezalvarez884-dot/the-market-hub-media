// Recap over the whole town: the payrolls count jobs in the businesses; the unemployment rate comes from the homes.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Frame, Ground, Head, Hi, Houses, Offices, OX, HX, World, between, glide, prog } from "./look/barrio";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 62, rz: -30, x: 0, y: 0, z: -1350, oy: 20 }, { rx: 60, rz: -14, x: 0, y: 0, z: -1250, oy: 20 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Ground />
      <Offices lit={1} /><Houses lit={1} />
      <Bill x={OX} y={-150} z={430}><span className="zt">Nóminas</span></Bill>
      <Bill x={HX} y={-150} z={150}><span className="zt amb">Paro</span></Bill>
    </World>}>
      <Head kick="Repaso"><h1 className="mid">Dos encuestas, <Hi say="hogares">dos cifras</Hi></h1></Head>
      <Card say="nóminas" style={{ left: 72, top: 1100, width: 420, padding: "16px 22px" }}>
        <span className="lab">Empresas</span><b style={{ fontSize: 38, lineHeight: 1.15 }}>Nóminas: cuántos empleos hay</b>
      </Card>
      <Card say="hogares" tone="amber" style={{ left: 512, top: 1100, width: 418, padding: "16px 22px" }}>
        <span className="lab">Hogares</span><b style={{ fontSize: 38, lineHeight: 1.15 }}>Paro: quién busca sin encontrar</b>
      </Card>
    </Frame>
  );
};
