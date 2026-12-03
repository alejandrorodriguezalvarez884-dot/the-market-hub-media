// Against the thesis: bitcoin was already falling. Highest daily close of 2026, 96,929 $ on 14 Jan; 53,912 $ at
// 18:06 Madrid on 3 Dec: −44.4 % (Yahoo Finance, data/series.js). The camera goes along the wall of weeks.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Hall3D, Head, Hi, Num, Src, World, between, glide, prog } from "./look/boveda";

export default () => {
  const t = useSeconds();
  const max = useSay("máximo"), push = useSay("empujón");
  const cam = between({ rx: 70, rz: 18, x: -1300, y: -120, z: -700, oy: 60 }, { rx: 70, rz: -6, x: -300, y: -120, z: -800, oy: 60 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}><Hall3D towers={0.25} labels={false} banks={0.3} upto={2 + prog(t, 0, 4) * 48} /></World>}>
      <Head kick="En contra" tone="amber"><h1>Bitcoin <Hi say="caía" tone="down">ya caía</Hi></h1></Head>
      <Card say={max} tone="down" style={{ left: 72, top: 1060, width: 860 }}>
        <span className="lab">Desde su cierre más alto de 2026</span>
        <Num to={-44.4} decimals={1} suffix=" %" say={max} className="num mid" />
        <small>96.929 $ el 14 de enero · 53.912 $ hoy, 18:06</small>
      </Card>
      <Card say={push} tone="key" style={{ left: 72, top: 1320, width: 860, padding: "16px 28px" }}>
        <span className="serif">Si sigue cayendo sin noticias del cifrado, el aviso fue <b>el empujón</b>.</span>
      </Card>
    </Frame>
  );
};
