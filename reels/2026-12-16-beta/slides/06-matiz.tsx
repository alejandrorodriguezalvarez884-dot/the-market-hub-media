// Beta is an average of the past: today, at 18:06 in Spain, the S&P 500 is up 0.66 % (Yahoo Finance); with a beta of 2.47
// Nvidia "would" be up 1.63 %; it is up 0.50 %. Drawn at 60 px per 1 %; the middle boat is the ghost of the average.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Harbour, Head, Hi, Src, Tag, World, between, ease, glide, prog } from "./look/ola";

export default () => {
  const t = useSeconds();
  const toca = useSay("tocaría"), sube = useSay("Sube");
  const cam = between({ rx: 58, rz: 14, x: 0, y: -40, z: -800, oy: 230 }, { rx: 62, rz: -8, x: 0, y: -40, z: -700, oy: 230 }, glide(prog(t, 0, 11)));
  const a = ease(prog(t, toca, 1.2)), b = ease(prog(t, sube - 0.2, 1));
  return (
    <Frame world={<World cam={cam}><Harbour px={60} step={0.5} gauge={[-2, 2.5]} sea={0.66} boats={[
      { move: 0.66, hull: "ink", label: <Tag name="S&P 500" v="+0,66 %" vt="g" /> },
      { move: 1.63 * a, hull: "blue", label: <Tag name="Según su beta" tone="blue" v="+1,63 %" />, show: a * 0.6 },
      { move: 0.50 * b, hull: "green", label: <Tag name="Nvidia, hoy" tone="green" v="+0,50 %" vt="g" />, show: b },
    ]} /></World>}>
      <Head kick="Ojo"><h1 className="mid">Una media del pasado, <Hi say="regla">no una regla</Hi></h1></Head>
      <Card say={sube} tone="key" style={{ left: 72, top: 1180, width: 858, padding: "14px 22px" }}>
        <b style={{ fontSize: 34, display: "block" }}>2,47 × 0,66 % = <span className="y">1,63 %</span>. Nvidia sube un 0,50 %.</b>
      </Card>
      <Src>Cada marca del poste, 0,5 %. Yahoo Finance, 16 dic., 18:06 h de España.</Src>
    </Frame>
  );
};
