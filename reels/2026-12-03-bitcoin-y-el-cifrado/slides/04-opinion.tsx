// The thesis, said as the reel's own opinion. The camera rises over the whole hall: wall, vault, banks, towers.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Hall3D, Head, Hi, World, between, glide, prog } from "./look/boveda";

export default () => {
  const t = useSeconds();
  const lock = useSay("cerradura");
  const cam = between({ rx: 66, rz: -16, x: -420, y: 40, z: -1200, oy: 120 }, { rx: 70, rz: -30, x: -440, y: 40, z: -1350, oy: 140 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Hall3D /></World>}>
      <Head kick="Nuestra lectura"><h1>No castiga la amenaza: <Hi say="tarda" tone="amber">castiga la espera</Hi></h1></Head>
      <Card say={lock} tone="key" style={{ left: 72, top: 1180, width: 860 }}>
        <span className="lab">Lo que pesa</span>
        <span className="serif">Lo que tarda cada uno en <b>cambiar la cerradura</b>.</span>
      </Card>
    </Frame>
  );
};
