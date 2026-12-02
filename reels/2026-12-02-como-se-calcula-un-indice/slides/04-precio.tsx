// By price, as the Dow does: one share of each. The 800 $ share weighs ten times the 80 $ one though its company is
// five times smaller (made-up), and the beam swings over.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Balance, Card, Ej, Frame, Ground, Head, Hi, World, between, glide, prog } from "./look/bascula";

export default () => {
  const t = useSeconds();
  const suma = useSay("suma");
  const cam = between({ rx: 64, rz: -36, x: -80, y: 0, z: -520, oy: 160 }, { rx: 66, rz: -16, x: 60, y: 0, z: -560, oy: 160 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Ground /><Balance mode={prog(t, suma, 1.8)} /></World>}>
      <Head kick="Dow Jones"><h1 className="mid">Pesa el <Hi say="precio">precio</Hi> de una acción</h1></Head>
      <Card say="treinta" tone="key" style={{ left: 72, top: 1130, width: 420, padding: "16px 24px" }}>
        <span className="lab">30 empresas</span><span style={{ display: "block", fontSize: 36 }}><b>suma de <span className="y">un precio</span> de cada una</b></span>
      </Card>
      <Card say="ochenta" tone="amber" style={{ left: 512, top: 1130, width: 418, padding: "14px 22px" }}>
        <Ej /><span style={{ display: "block", fontSize: 30 }}>La acción de 800 $ pesa <b>10 veces</b> la de 80 $</span>
      </Card>
    </Frame>
  );
};
