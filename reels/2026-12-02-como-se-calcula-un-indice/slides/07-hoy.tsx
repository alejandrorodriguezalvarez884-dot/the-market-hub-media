// Today at 18:07 in Spain: Nvidia -3.13 % takes 29.2 points from the Dow; Amgen +3.99 % (485.23 $ on 466.63 $) adds
// 110.6, 29 % of the thirty's +381.9 (Yahoo Finance; points = change in $ / 0.16825).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { AMGN_X, Bill, Card, Frame, Ground, Head, Hi, Logo, NVDA_X, QK, Row, Src, World, between, glide, prog } from "./look/bascula";

export default () => {
  const t = useSeconds();
  const amgen = useSay("Amgen");
  const cam = between({ rx: 62, rz: -30, x: 100, y: 0, z: -900, oy: 60 }, { rx: 62, rz: -22, x: -300, y: 0, z: -900, oy: 60 }, glide(prog(t, amgen - 0.6, 2.4)));
  return (
    <Frame world={<World cam={cam}><Ground /><Row as={1} />
      <Bill x={NVDA_X} y={0} z={29.2 * QK + 20}><span className="zt red">Nvidia −29</span></Bill>
      <Bill x={AMGN_X} y={0} z={110.6 * QK + 20} opacity={t > amgen ? 1 : 0}><span className="zt" style={{ background: "#13a067" }}>Amgen +111</span></Bill>
    </World>}>
      <Head kick="Hoy · 18:07 h"><h1 className="mid">Lo que le suma <Hi say="tercio">cada una</Hi></h1></Head>
      <Card say="Nvidia" tone="down" style={{ left: 72, top: 1110, width: 280, padding: "14px 20px" }}>
        <span className="lab"><Logo name="nvidia" h={32} style={{ marginRight: 10 }} />−3,1 %</span><span className="num sm">−29</span><small>puntos del Dow</small>
      </Card>
      <Card say="Amgen" tone="up" style={{ left: 372, top: 1110, width: 280, padding: "14px 20px" }}>
        <span className="lab">Amgen · +4,0 %</span><span className="num sm">+111</span><small>puntos del Dow</small>
      </Card>
      <Card say="tercio" tone="key" style={{ left: 672, top: 1110, width: 258, padding: "14px 20px" }}>
        <span className="lab">De la subida</span><span className="num sm" style={{ color: "#ffc85c" }}>29 %</span><small style={{ color: "#b3a993" }}>solo Amgen</small>
      </Card>
      <Src>Puntos: lo que sube o baja cada acción desde el cierre del 1 dic., entre 0,16825. Yahoo Finance, 2 dic., 18:07 h de España.</Src>
    </Frame>
  );
};
