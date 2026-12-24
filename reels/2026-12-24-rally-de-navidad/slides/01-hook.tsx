// Hook: the Santa Claus rally starts today (Jeff Hirsch, Almanac Trader, 24 Dec 2026); the S&P 500 at
// 7,434.91 at 18:06 Madrid, +0.77 % on the 23rd's 7,378.44 (Yahoo Finance). Readable without sound
// from frame 0: the headline, today's figure and this year's pillar lit among the last ones.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Decades, Frame, Ground, Head, Hi, Piles, Pillars, Sign, Snow, Src, Tag, World, YearTag, between, clamp, ease, glide, gx, gy, gz, pileTop, prog, PILES, TODAY } from "./look/nieve";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 66, rz: -24, x: 150, y: 560, z: -250, oy: -110 }, { rx: 62, rz: -34, x: 80, y: 480, z: -520, oy: -110 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<><World cam={cam}><Ground><Decades /><Pillars /></Ground>
      <YearTag year={2026} tone="amb">+0,8 %<small>hoy · 18:06</small></YearTag></World><Snow /></>}>
      <Head kick="Jueves 24 de diciembre · S&amp;P 500" tone="amber"><h1>Empieza el rally <Hi tone="amber">de Navidad</Hi></h1></Head>
      <Card tone="amber" style={{ left: 72, top: 1090, width: 470 }}>
        <span className="lab">S&amp;P 500 hoy</span>
        <span className="num sm">+0,77 %</span>
        <small>7.434,91 puntos · 18:06</small>
      </Card>
      <Card say="ventana" style={{ left: 570, top: 1090, width: 410 }}>
        <span className="lab">La ventana</span>
        <span className="num sm">7 sesiones</span>
        <small>hasta el 5 de enero</small>
      </Card>
      <Src>Hora de España. Cada pilar, lo que hizo el S&amp;P 500 en esas siete sesiones de un año (verde, sube; rojo, baja); el ámbar, el de este año, abierto hoy. Yahoo Finance.</Src>
    </Frame>
  );
};
