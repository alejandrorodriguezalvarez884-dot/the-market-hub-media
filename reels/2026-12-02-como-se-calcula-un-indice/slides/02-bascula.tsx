// The example: two ways of weighing the members of an index, by what the whole company is worth or by what one share
// costs. A big company with cheap shares and a small one with dear shares on a balance. Made-up, marked "Ejemplo".
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Balance, Card, Ej, Frame, Ground, Head, Hi, World, between, glide, prog } from "./look/bascula";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 70, rz: -14, x: 0, y: 0, z: -620, oy: 160 }, { rx: 66, rz: -24, x: 0, y: 0, z: -560, oy: 160 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Ground /><Balance mode={0} show={prog(t, 0.2, 2.5)} /></World>}>
      <Head kick="Ejemplo · una báscula"><h1 className="mid">¿Por lo que vale, o por lo que <Hi say="cuesta">cuesta</Hi>?</h1></Head>
      <Card say="entera" style={{ left: 72, top: 1130, width: 420, padding: "14px 22px" }}>
        <Ej /><span style={{ display: "block", fontSize: 30 }}><b>Grande</b>: vale 1.000 millones; su acción, 80 $</span>
      </Card>
      <Card say="cuesta" tone="amber" style={{ left: 512, top: 1130, width: 418, padding: "14px 22px" }}>
        <Ej /><span style={{ display: "block", fontSize: 30 }}><b>Pequeña</b>: vale 200 millones; su acción, 800 $</span>
      </Card>
    </Frame>
  );
};
