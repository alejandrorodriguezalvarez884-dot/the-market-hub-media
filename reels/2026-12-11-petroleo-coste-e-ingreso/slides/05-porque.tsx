// Why it falls, as Reuters tells it (Yahoo Finance, 11 Dec 2026): the House backs a resolution to stop military action
// against Iran unless Congress authorises it; in Israel, Gadi Eisenkot replaces Netanyahu at the head of a minority
// government. The barrel sinks from yesterday's 81.91 $ to 77.39 $ (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Barrel, Card, Frame, Ground, Head, Hi, Sides, Src, World, between, glide, mix, prog } from "./look/barril";

export default () => {
  const t = useSeconds();
  const wa = useSay("Washington"), is = useSay("Israel"), pesa = useSay("riesgo");
  const cam = between({ rx: 70, rz: -8, x: 0, y: 0, z: -1150, oy: 300 }, { rx: 64, rz: 10, x: 0, y: 0, z: -1250, oy: 300 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground /><Sides tags={0} /><Barrel price={mix(81.91, 77.39, glide(prog(t, pesa - 0.3, 1.4)))} ghost={81.91} /></World>}>
      <Head kick="¿Por qué baja?"><h1 className="mid">Menos riesgo de <Hi say="guerra">guerra</Hi></h1></Head>
      <Card say={wa} style={{ left: 72, top: 1110, width: 420, padding: "16px 22px" }}>
        <span className="lab">Washington</span><b style={{ fontSize: 30 }}>La Cámara aprueba frenar la acción militar contra Irán sin permiso del Congreso</b>
      </Card>
      <Card say={is} style={{ left: 512, top: 1110, width: 418, padding: "16px 22px" }}>
        <span className="lab">Israel</span><b style={{ fontSize: 30 }}>Eisenkot sustituye a Netanyahu, con un Gobierno en minoría</b>
      </Card>
      <Src>Reuters, en Yahoo Finance, 11 de diciembre de 2026. El barril de Texas: 81,91 $ al cierre anterior; 77,39 $ a las 17:57 h.</Src>
    </Frame>
  );
};
