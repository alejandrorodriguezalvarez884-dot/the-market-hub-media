// The 3-month bill: 4.247 % at 17:52 Madrid on 8 Dec, its highest of 2026 (low: 3.507 % on 8 Jan),
// above the Fed's 4.00 % ceiling (Yahoo Finance, ^IRX; FRED). Near row: weekly closes.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Dam, Frame, Head, Hi, Over, Src, World, between, ease, glide, prog } from "./look/presa";

export default () => {
  const t = useSeconds();
  const above = useSay("Más"), done = useSay("Cobra");
  const cam = between({ rx: 64, rz: -46, x: -420, y: 60, z: -560, oy: 130 }, { rx: 60, rz: -36, x: -160, y: 80, z: -460, oy: 130 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Dam bond={0.25} lit={[0, 49]} />
      <Over i={49} row="bill" opacity={ease(prog(t, 0.4, 0.6))}>4,25 %<small>letra 3 meses · hoy</small></Over></World>}>
      <Head kick="La deuda más corta del Tesoro"><h1>La letra ya cobra <Hi say="subida" tone="ice">la subida</Hi></h1></Head>
      <Card tone="ice" style={{ left: 72, top: 1160, width: 430 }}>
        <span className="lab">Letra a 3 meses</span>
        <span className="num sm">4,25 %</span>
        <small>17:52 · lo más alto de 2026</small>
      </Card>
      <Card say={above} tone="up" style={{ left: 530, top: 1160, width: 420 }}>
        <span className="lab">Techo de la Fed</span>
        <span className="num sm">4,00 %</span>
        <small>la letra, por encima</small>
      </Card>
      <Src style={{ top: 1360 }}>Hora de España. Fila cercana: la letra del Tesoro a 13 semanas, último cierre de cada semana, desde el 3 %. Yahoo Finance (^IRX); FRED.</Src>
    </Frame>
  );
};
