// Hook: the Fed decides today at 20:00 in Spain (Federal Reserve calendar). The road of terms with today's yields standing
// from frame 0: 3 months 4.25 %, 5 years 4.81 %, 10 years 4.97 %, 30 years 5.33 % (Yahoo Finance, 17:51 in Spain).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Road, Src, Towers, World, between, glide, prog } from "./look/curva";
import { TODAY } from "./look/curva-data";

export default () => {
  const t = useSeconds();
  const mercado = useSay("mercado");
  const cam = between({ rx: 62, rz: -14, x: 60, y: 0, z: -1350, oy: 40 }, { rx: 58, rz: -24, x: 120, y: 0, z: -1250, oy: 40 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}><Ground /><Road /><Towers vals={TODAY} grow={[0.55 + prog(t, 0, 0.6), 0.5 + prog(t, 0.1, 0.6), 0.5 + prog(t, 0.2, 0.6), 0.5 + prog(t, 0.3, 0.6)]} /></World>}>
      <Head kick="Aprende · la curva de tipos"><h1>Hoy decide la Fed: <Hi say="mercado">mira la curva</Hi></h1></Head>
      <Card say="Fed" tone="key" style={{ left: 72, top: 1120, width: 420, padding: "16px 22px" }}>
        <span className="lab">La Fed decide</span><span className="num sm">20:00 h</span><small style={{ color: "#b3a993" }}>Hora de España</small>
      </Card>
      <Card say={mercado} tone="amber" style={{ left: 512, top: 1120, width: 418, padding: "16px 22px" }}>
        <span className="lab">30 años, hoy</span><span className="num sm">5,33 %</span>
      </Card>
      <Src>Rendimiento de la deuda de EE. UU. a cada plazo, a las 17:51 h de hoy. Yahoo Finance; Reserva Federal.</Src>
    </Frame>
  );
};
