// 6 Oct 2026: the S&P 500's highest close, 7.818,93, +14,2 % in the year against +10,8 % for RSP; since
// then S&P 500 −7,4 %, RSP +0,3 % (Yahoo Finance). The posts after 6 Oct light up.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, DAYS, DayTag, Dust, Frame, GRN, AMB, RED, ICEC, VIO, Track, Head, Hi, Posts, Sign, Src, Tag, Tower, Logo, Num, World, between, clamp, dx, ease, glide, hp, idx, mix, prog, N, OCT6, TK, TX, YA, YB } from "./look/pista";

export default () => {
  const t = useSeconds();
  const since = useSay("entonces");
  const cam = between({ rx: 68, rz: -20, x: 450, y: 0, z: -820, oy: 240 }, { rx: 64, rz: -34, x: 900, y: 0, z: -760, oy: 240 }, glide(prog(t, 0, 7)));
  const p = ease(prog(t, since, 0.6));
  return (
    <Frame world={<><World cam={cam}><Track><Posts from={t >= since ? OCT6 : 0} dim={p} /></Track>
      <DayTag date="2026-10-06" on="a" tone="amb" small>+14,2 %<small>6 oct</small></DayTag>
      <DayTag date="2026-10-06" on="b" tone="grn" small>+10,8 %</DayTag></World><Dust /></>}>
      <Head kick="El corte del 6 de octubre" tone="amber"><h1>Dos años <Hi say="entonces" tone="amber">en uno</Hi></h1></Head>
      <Card style={{ left: 72, top: 1040, width: 900, padding: "14px 26px" }}>
        <div className="line"><span>6 oct, máximo del S&amp;P 500</span><b className="ice">7.818,93</b></div>
      </Card>
      <Card say={since} style={{ left: 72, top: 1150, width: 900, padding: "14px 26px" }}>
        <div className="line"><span>Desde el 6 oct, S&amp;P 500</span><b className="down">−7,4 %</b></div>
        <div className="line"><span>Desde el 6 oct, la empresa media</span><b className="up">+0,3 %</b></div>
      </Card>
      <Src>Cierres del S&amp;P 500 y del RSP; hoy, el precio de las 18:06 de España. Yahoo Finance, cálculos de Market Hub.</Src>
    </Frame>
  );
};
