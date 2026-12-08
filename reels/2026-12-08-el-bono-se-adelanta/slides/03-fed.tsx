// The Fed: one change in 2026, the target range from 3.50–3.75 % to 3.75–4.00 % on 17 Sep (FRED,
// DFEDTARU/DFEDTARL; the meeting of 15-16 Sep, federalreserve.gov). The water is its ceiling.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Dam, Frame, Head, Hi, HIKE, Src, World, between, ease, glide, prog, wx, zof } from "./look/presa";

export default () => {
  const t = useSeconds();
  const sep = useSay("septiembre"), top = useSay("techo");
  const cam = between({ rx: 66, rz: -40, x: -700, y: 0, z: -620, oy: 120 }, { rx: 62, rz: -30, x: -420, y: 0, z: -560, oy: 120 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Dam bond={0.3} bill={0.3} />
      <Bill x={wx(HIKE - 6)} y={0} z={zof(3.75) + 10} opacity={ease(prog(t, 0.3, 0.6))}><div className="dtag fed">3,75 %<small>hasta sep</small></div></Bill>
      <Bill x={wx(HIKE + 3)} y={0} z={zof(4.0) + 10} opacity={ease(prog(t, sep, 0.6))}><div className="dtag fed">4,00 %<small>desde el 17 sep</small></div></Bill></World>}>
      <Head kick="La Reserva Federal en 2026" tone="up"><h1>Una sola subida: <Hi say="cuarto" tone="up">un cuarto de punto</Hi></h1></Head>
      <Card say={top} tone="up" style={{ left: 72, top: 1160, width: 520 }}>
        <span className="lab">Techo de los tipos de la Fed</span>
        <span className="num sm">4,00 %</span>
        <small>3,75–4,00 % desde el 17 de septiembre</small>
      </Card>
      <Src style={{ top: 1360 }}>El agua: el techo del objetivo de tipos de la Fed, cada semana. FRED (Reserva Federal de San Luis).</Src>
    </Frame>
  );
};
