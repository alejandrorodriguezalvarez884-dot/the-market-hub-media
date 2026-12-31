// What "the average company" is: the S&P 500 Equal Weight Index, every company about 0,2 %, rebalanced
// every quarter (S&P Dow Jones Indices, FAQ). Its fund, RSP, 191,56 $ → 212,91 $, +11,1 % (Yahoo Finance).
// The camera moves along the green lane, the amber one dimmed.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, DAYS, DayTag, Dust, Frame, GRN, AMB, RED, ICEC, VIO, Track, Head, Hi, Posts, Sign, Src, Tag, Tower, Logo, Num, World, between, clamp, dx, ease, glide, hp, idx, mix, prog, N, OCT6, TK, TX, YA, YB } from "./look/pista";

export default () => {
  const t = useSeconds();
  const fund = useSay("fondo");
  const cam = between({ rx: 66, rz: -40, x: 700, y: -60, z: -780, oy: 250 }, { rx: 62, rz: -18, x: 200, y: -150, z: -900, oy: 230 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<><World cam={cam}><Track><Posts a={0.35} /></Track>
      <DayTag date="2026-12-31" on="b" tone="grn" small opacity={ease(prog(t, fund, 0.5))}>+11,1 %<small>RSP</small></DayTag></World><Dust /></>}>
      <Head kick="Qué es la empresa media" tone="up"><h1>500 empresas, <Hi say="igual" tone="up">el mismo peso</Hi></h1></Head>
      <Card style={{ left: 72, top: 1040, width: 900, padding: "14px 26px" }}>
        <div className="line"><span>Peso de cada empresa</span><b className="up">≈ 0,2 %</b></div>
        <div className="line"><span>Se reajusta</span><b className="ice">cada trimestre</b></div>
      </Card>
      <Card say={fund} tone="up" style={{ left: 72, top: 1215, width: 620, padding: "14px 26px" }}>
        <div className="line"><span>RSP, 31 dic 2025 → hoy</span><b className="up">+11,1 %</b></div>
      </Card>
      <Src>S&amp;P Dow Jones Indices (S&amp;P 500 Equal Weight Index). RSP: 191,56 $ → 212,91 $, Yahoo Finance, 18:06 de España.</Src>
    </Frame>
  );
};
