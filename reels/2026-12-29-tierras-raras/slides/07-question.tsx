// The close: the law becomes law without Trump's signature, expected on 2 Jan (Yahoo Finance, 28 Dec);
// China's notice suspending its October 2025 rare-earth controls runs to 10 Jan (Stock Titan, 24 Dec).
// The camera pulls back over the whole quarry while the question is asked.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Block, BX, Card, DAYS, DayTag, Dust, Frame, GRN, ICEC, Ground, Head, Hi, Ridges, Sign, Src, Tag, World, between, clamp, dx, ease, glide, hm, hu, idx, mix, prog, BK, N, REB, YM, YU } from "./look/cantera";

export default () => {
  const t = useSeconds();
  const read = useSay("leo");
  const cam = between({ rx: 66, rz: -30, x: 900, y: 0, z: -900, oy: 220 }, { rx: 56, rz: -26, x: 150, y: 0, z: -1800, oy: 180 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<><World cam={cam}><Ground><Ridges /></Ground></World><Dust /></>}>
      <Head kick="Lo que queda abierto"><h1>¿Quién pone <Hi say="decide" tone="amber">el precio</Hi>?</h1></Head>
      <Card style={{ left: 72, top: 1030, width: 900, padding: "14px 26px" }}>
        <div className="line"><span>La ley de los chips, sin la firma de Trump</span><b className="ice">2 ene</b></div>
        <div className="line"><span>Vence la pausa china de las tierras raras</span><b className="ice">10 ene</b></div>
      </Card>
      <Card say={read} style={{ left: 72, top: 1220, width: 560, padding: "18px 24px" }}>
        <Sign>Te leo en comentarios</Sign>
      </Card>
    </Frame>
  );
};
