// The made-up example: 100 euros, halved to 50, up 50 % to 75, not 100. Back to 100 takes +100 %. Marked "Ejemplo".
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Ej, Frame, Ground, Head, Hi, Towers, World, between, glide, prog } from "./look/pozo";

export default () => {
  const t = useSeconds();
  const mitad = useSay("mitad"), suben = useSay("suben"), doble = useSay("doble");
  const cam = between({ rx: 62, rz: -14, x: -140, y: 0, z: -1000, oy: 10 }, { rx: 60, rz: -22, x: 40, y: 0, z: -1080, oy: 10 }, glide(prog(t, mitad, 5)));
  return (
    <Frame world={<World cam={cam}><Ground /><Towers grow={[prog(t, 0.1, 0.8), prog(t, mitad - 0.3, 0.8), prog(t, suben, 1)]} glass={prog(t, doble - 1.5, 0.8)} /></World>}>
      <Head kick="Cien euros"><h1 className="mid">La mitad se recupera con el <Hi say="doble">doble</Hi></h1></Head>
      <Card say="cincuenta" style={{ left: 72, top: 1100, width: 420, padding: "16px 22px" }}>
        <Ej /><span className="lab">100 € → 50 €</span><span className="num sm" style={{ color: "#d6402f" }}>−50 %</span>
      </Card>
      <Card say={doble - 0.1} tone="up" style={{ left: 512, top: 1100, width: 418, padding: "16px 22px" }}>
        <Ej /><span className="lab">50 € → 100 €</span><span className="num sm">+100 %</span>
      </Card>
    </Frame>
  );
};
