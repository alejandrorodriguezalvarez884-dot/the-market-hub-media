// What would prove the opinion wrong: tomorrow's projections (federalreserve.gov calendar, 8-9 Dec
// with projections) and the 10-year above its 2026 high, 5.311 % on 5 Oct (Yahoo Finance, ^TNX).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Dam, Frame, Head, Hi, Over, Src, World, between, ease, glide, prog } from "./look/presa";

export default () => {
  const t = useSeconds();
  const proj = useSay("previsiones"), bond = useSay("bono");
  const cam = between({ rx: 72, rz: -24, x: -300, y: -60, z: -620, oy: 150 }, { rx: 70, rz: -34, x: -260, y: -60, z: -540, oy: 150 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Dam bill={0.3} lit={[36, 49]} />
      <Over i={39} row="bond" opacity={ease(prog(t, bond, 0.6))}>máx. 5,31 %<small>5 oct</small></Over></World>}>
      <Head kick="Lo que me haría cambiar de idea" tone="amber"><h1>Que la Fed <Hi say="Entonces" tone="up">tome el mando</Hi></h1></Head>
      <Card say={proj} style={{ left: 72, top: 1140, width: 860 }}>
        <div className="line"><span>Sus previsiones del 9 dic</span><b>más subidas en 2027</b></div>
        <div className="line"><span>El bono a 10 años</span><b>sobre el 5,31 %</b></div>
      </Card>
      <Src style={{ top: 1360 }}>El máximo de cierre de 2026 del bono a 10 años: Yahoo Finance (^TNX). Las previsiones: calendario de la Reserva Federal.</Src>
    </Frame>
  );
};
