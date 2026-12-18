// Expiry day: the SPY's volume on the three quarterly expiries of 2026 against the mean of the 20 sessions before
// (Yahoo Finance; computed here): 20 Mar 163.6 M vs 88.8 M (1.84x); 18 Jun 80.9 M vs 56.8 M (1.42x); 18 Sep 65.4 M vs
// 39.8 M (1.64x). Towers at 2.6 px per million.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { AMB, Card, Floor, Frame, GREY, Head, Hi, Src, Tower, World, between, ease, glide, prog } from "./look/umbral";

const K = 2.6;
const D = [
  { d: "20 mar", avg: 88.79, day: 163.62, x: "×1,84" },
  { d: "18 jun", avg: 56.76, day: 80.88, x: "×1,42" },
  { d: "18 sep", avg: 39.83, day: 65.40, x: "×1,64" },
];
export default () => {
  const t = useSeconds();
  const s = useSay("SPY,"), m = useSay("movió");
  const cam = between({ rx: 62, rz: -22, x: 0, y: 0, z: -320, oy: 150 }, { rx: 60, rz: -6, x: 0, y: 0, z: -280, oy: 150 }, glide(prog(t, 0, 14)));
  const g = ease(prog(t, s - 0.5, 1.4)), a = ease(prog(t, m, 1.6));
  return (
    <Frame world={<World cam={cam}>
      <Floor />
      {D.map((v, i) => {
        const x = -350 + i * 350;
        return (
          <React.Fragment key={i}>
            <Tower x={x - 65} y={0} h={v.avg * K * g} faces={GREY} label={g > 0.6 ? <span className="tickl">media</span> : undefined} />
            <Tower x={x + 65} y={0} h={v.day * K * a} faces={AMB} label={a > 0.6 ? <span className="pt y">{v.d} · {v.x}</span> : undefined} />
          </React.Fragment>
        );
      })}
    </World>}>
      <Head kick="El día del vencimiento"><h1 className="mid">Se mueve <Hi say="movió">más volumen</Hi></h1></Head>
      <Card say={m} style={{ left: 72, top: 1170, width: 858, padding: "14px 22px" }}>
        <span className="lab">SPY, día del vencimiento frente a sus 20 sesiones anteriores</span>
        <b style={{ fontSize: 34 }}>De <span style={{ color: "#e08a00" }}>1,42</span> a <span style={{ color: "#e08a00" }}>1,84 veces</span> la media</b>
      </Card>
      <Src>Volumen diario del SPY, en millones de participaciones: 163,6 frente a 88,8; 80,9 frente a 56,8; 65,4 frente a 39,8. Yahoo Finance; cálculo de Market Hub.</Src>
    </Frame>
  );
};
