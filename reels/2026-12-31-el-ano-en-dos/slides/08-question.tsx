// The close: Friday 1 Jan the market is shut, 2027 starts on Monday 4 Jan (Stock Titan, 30 Dec close
// reel). The camera pulls back over the whole track while the question is asked.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, DAYS, DayTag, Dust, Frame, GRN, AMB, RED, ICEC, VIO, Track, Head, Hi, Posts, Sign, Src, Tag, Tower, Logo, Num, World, between, clamp, dx, ease, glide, hp, idx, mix, prog, N, OCT6, TK, TX, YA, YB } from "./look/pista";

export default () => {
  const t = useSeconds();
  const read = useSay("leo");
  const cam = between({ rx: 64, rz: -30, x: 800, y: 0, z: -950, oy: 220 }, { rx: 54, rz: -24, x: 100, y: 0, z: -1850, oy: 180 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<><World cam={cam}><Track><Posts /></Track></World><Dust /></>}>
      <Head kick="Lo que queda abierto"><h1>¿Unas pocas, o <Hi say="media" tone="up">la media</Hi>?</h1></Head>
      <Card style={{ left: 72, top: 1050, width: 900, padding: "14px 26px" }}>
        <div className="line"><span>Viernes 1, bolsa cerrada</span><b className="ice">1 ene</b></div>
        <div className="line"><span>Empieza 2027 en Wall Street</span><b className="ice">lun 4 ene</b></div>
      </Card>
      <Card say={read} style={{ left: 72, top: 1230, width: 560, padding: "18px 24px" }}>
        <Sign>Te leo en comentarios</Sign>
      </Card>
    </Frame>
  );
};
