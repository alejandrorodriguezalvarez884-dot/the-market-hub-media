// Against the thesis: if the strait closed again as in March (WTI +68.5 % from 27 Feb to 7 Apr; today +5.0 %).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Channel, Frame, Head, Hi, Src, World, between, glide, prog } from "./look/estrecho";

export default () => {
  const t = useSeconds();
  const day = useSay("día"), five = useSay("sesenta");
  const cam = between({ rx: 76, rz: 12, x: -700, y: 0, z: -900, oy: 60 }, { rx: 74, rz: 22, x: -760, y: 0, z: -820, oy: 60 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Channel lit={[8, 13]} /></World>}>
      <Head kick="Lo que nos haría cambiar de idea"><h1>Que el estrecho <Hi say="cerrarse" tone="amber">se cierre otra vez</Hi></h1></Head>
      <Card say={day} tone="amber" style={{ left: 72, top: 1190, width: 400 }}>
        <span className="lab">Crudo, hoy</span>
        <span className="num sm">+5,0 %</span>
      </Card>
      <Card say={five} tone="down" style={{ left: 500, top: 1190, width: 450 }}>
        <span className="lab">En cinco semanas, 2026</span>
        <span className="num sm">+68,5 %</span>
      </Card>
      <Src style={{ top: 1350 }}>Petróleo de Texas, del 27 de febrero al 7 de abril, y frente al cierre del lunes a las 17:56. Yahoo Finance.</Src>
    </Frame>
  );
};
