// The concept: oil is a price with two sides. The pipe runs to the oil companies (income), the runway to the airlines
// (cost). The barrel stands at today's price (77.39 $, Yahoo Finance, 17:57 in Spain).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Barrel, Card, Frame, Ground, Head, Hi, Sides, Src, World, between, glide, prog } from "./look/barril";

export default () => {
  const t = useSeconds();
  const pet = useSay("petrolera"), aer = useSay("aerolínea");
  const cam = between({ rx: 62, rz: 20, x: -300, y: 0, z: -1600, oy: 240 }, { rx: 60, rz: -20, x: 300, y: 0, z: -1600, oy: 240 }, glide(prog(t, pet - 0.5, aer - pet + 1.5)));
  return (
    <Frame world={<World cam={cam}><Ground /><Sides tags={prog(t, pet - 0.3, 0.5)} /><Barrel price={77.39} /></World>}>
      <Head kick="El concepto"><h1>Un precio con <Hi say="lados">dos lados</Hi></h1></Head>
      <Card say={pet} tone="down" style={{ left: 72, top: 1150, width: 420, padding: "16px 22px" }}>
        <span className="lab">Petrolera</span><b style={{ fontSize: 36 }}>Le pagan por cada barril</b>
      </Card>
      <Card say={aer} tone="up" style={{ left: 512, top: 1150, width: 418, padding: "16px 22px" }}>
        <span className="lab">Aerolínea</span><b style={{ fontSize: 36 }}>Lo paga en queroseno</b>
      </Card>
      <Src>El barril: petróleo de Texas (WTI), 77,39 $ hoy a las 17:57 h. Yahoo Finance.</Src>
    </Frame>
  );
};
