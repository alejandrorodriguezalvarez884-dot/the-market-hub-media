// Revisions: September's payrolls were first published as +60,000 and are now +3,000; October +165,000 -> +144,000
// (BLS, 4 Dec 2026). The Fed meets on 8 and 9 December (Federal Reserve calendar).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Months, MX, Src, World, between, glide, mix, prog } from "./look/barrio";

export default () => {
  const t = useSeconds();
  const sep = useSay("septiembre"), tres = useSay("tres");
  const p = glide(prog(t, tres - 0.3, 1.2));
  const cam = between({ rx: 62, rz: -14, x: 0, y: 0, z: -1150, oy: 0 }, { rx: 58, rz: -20, x: MX(9), y: 0, z: -760, oy: 0 }, glide(prog(t, sep - 0.8, 2)));
  return (
    <Frame world={<World cam={cam}><Ground /><Months hi={["Sep"]} was={{ Sep: Math.round(mix(60, 3, p)) }} /></World>}>
      <Head kick="Las revisiones"><h1 className="mid">La cifra de un mes <Hi say="corrigen">se corrige</Hi></h1></Head>
      <Card say="septiembre" style={{ left: 72, top: 1080, width: 420, padding: "16px 22px" }}>
        <span className="lab">Septiembre</span>
        <div className="line"><span>Primera cifra</span><b>+60.000</b></div>
        <div className="line"><span>Ahora</span><b className="y">+3.000</b></div>
      </Card>
      <Card say="Reserva" tone="key" style={{ left: 512, top: 1080, width: 418, padding: "16px 22px" }}>
        <span className="lab">Reserva Federal</span><b style={{ fontSize: 44, lineHeight: 1.1 }}>Decide el <span className="y">9 dic.</span></b>
        <small style={{ color: "#b3a993" }}>reunión del 8 y 9 de diciembre</small>
      </Card>
      <Src>Nóminas no agrícolas, cambio de cada mes (FRED, datos del BLS). Revisiones: BLS, 4 dic. 2026. Fechas: Reserva Federal.</Src>
    </Frame>
  );
};
