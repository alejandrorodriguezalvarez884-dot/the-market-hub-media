// Meanwhile: energy (XLE) +40,1 % in 2026, health (XLV) +15,9 %, consumer staples (XLP) +12,9 %, against
// +5,8 % for the S&P 500 (Yahoo Finance, 18:06 Madrid). Towers rise in the infield, one per sector.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, DAYS, DayTag, Dust, Frame, GRN, AMB, RED, ICEC, VIO, Track, Head, Hi, Posts, Sign, Src, Tag, Tower, Logo, Num, World, between, clamp, dx, ease, glide, hp, idx, mix, prog, N, OCT6, TK, TX, YA, YB } from "./look/pista";

export default () => {
  const t = useSeconds();
  const en = useSay("energía"), he = useSay("salud"), st = useSay("básico");
  const cam = between({ rx: 64, rz: -20, x: 1550, y: -60, z: -850, oy: 180 }, { rx: 60, rz: -10, x: 1800, y: -40, z: -700, oy: 170 }, glide(prog(t, 0, 6)));
  const T: [number, number, number, readonly [string, string, string], string, string][] = [
    [TX - 200, 40.1, en, GRN, "energía", "+40,1 %"], [TX - 20, 15.9, he, ICEC, "salud", "+15,9 %"], [TX + 160, 12.9, st, VIO, "consumo básico", "+12,9 %"], [TX + 340, 5.8, 0, AMB, "S&P 500", "+5,8 %"],
  ];
  return (
    <Frame world={<><World cam={cam}><Track><Posts dim={1} to={-1} />
      {T.map(([x, pct, at, c]) => <Tower key={x} x={x} pct={pct} grow={prog(t, at, 1)} c={c} />)}</Track>
      {T.map(([x, pct, at, , lab, txt]) => (
        <Tag key={lab} x={x + 65} y={-25} z={pct * TK * ease(prog(t, at, 1)) + 24} tone={lab === "S&P 500" ? "amb" : lab === "energía" ? "grn" : lab === "salud" ? "ice" : "vio"} small opacity={ease(prog(t, at + 0.4, 0.4))}>{txt}<small>{lab}</small></Tag>
      ))}</World><Dust n={30} /></>}>
      <Head kick="El resto del año" tone="up"><h1>La energía, <Hi say="cuarenta" tone="up">un 40 % más</Hi></h1></Head>
      <Card style={{ left: 72, top: 1060, width: 900, padding: "14px 26px" }}>
        <div className="line"><span>Energía (XLE)</span><b className="up">{t >= en ? "+40,1 %" : "…"}</b></div>
        <div className="line"><span>Salud (XLV)</span><b className="up">{t >= he ? "+15,9 %" : "…"}</b></div>
        <div className="line"><span>Consumo básico (XLP)</span><b className="up">{t >= st ? "+12,9 %" : "…"}</b></div>
      </Card>
      <Src>Lo que suben en 2026 los fondos sectoriales del S&amp;P 500, frente al índice. Yahoo Finance, 18:06 de España.</Src>
    </Frame>
  );
};
