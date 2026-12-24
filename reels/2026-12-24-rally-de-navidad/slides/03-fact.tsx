// It exists: since 1950 the S&P 500 rose in 58 of 76 Christmas windows, on average +1.25 %; any seven
// sessions since 1950, +0.25 % on average and up 57.9 % of the time (Yahoo Finance closes, computed
// here, data/santa.json). The pillars rise year by year as the voice tells it.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Decades, Frame, Ground, Head, Hi, Piles, Pillars, Sign, Snow, Src, Tag, World, YearTag, between, clamp, ease, glide, gx, gy, gz, pileTop, prog, PILES, TODAY } from "./look/nieve";

export default () => {
  const t = useSeconds();
  const n = useSay("ocho"), media = useSay("media"), cual = useSay("cualquiera");
  const cam = between({ rx: 58, rz: -14, x: 0, y: 200, z: -900, oy: -110 }, { rx: 50, rz: -28, x: -40, y: 60, z: -1250, oy: -90 }, glide(prog(t, 0, 12)));
  const grow = 76 * clamp((t - 0.2) / Math.max(1, n + 0.6 - 0.2));
  return (
    <Frame world={<><World cam={cam}><Ground><Decades /><Pillars upto={grow} today={0} /></Ground></World><Snow n={50} /></>}>
      <Head kick="Desde 1950" tone="up"><h1>Sube tres <Hi say="tres" tone="up">de cada cuatro</Hi></h1></Head>
      <Card say={n} tone="up" style={{ left: 72, top: 1070, width: 360 }}>
        <span className="lab">Navidades en verde</span>
        <span className="num sm">58 de 76</span>
      </Card>
      <Card say={media} style={{ left: 456, top: 1070, width: 530, fontSize: 28 }}>
        <div className="line"><span>Media en Navidad</span><b className="up">+1,25 %</b></div>
        <div className="line" style={{ opacity: ease(prog(t, cual, 0.5)) }}><span>Siete sesiones al azar</span><b>+0,25 %</b></div>
      </Card>
      <Src>S&amp;P 500, de 1950 a 2025: del cierre anterior a la ventana al cierre de su segunda sesión del año nuevo. Cierres de Yahoo Finance; cálculo de Market Hub.</Src>
    </Frame>
  );
};
