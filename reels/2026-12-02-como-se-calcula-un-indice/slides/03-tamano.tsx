// By size, as the S&P 500 does: price times all the shares. The big company weighs five times the small one
// (1,000 against 200, made-up) and the beam leans to it.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Balance, Card, Ej, Frame, Ground, Head, Hi, World, between, glide, prog } from "./look/bascula";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 66, rz: -24, x: -40, y: 0, z: -560, oy: 160 }, { rx: 64, rz: -36, x: -80, y: 0, z: -520, oy: 160 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Ground /><Balance mode={0} /></World>}>
      <Head kick="S&P 500"><h1>Pesa el <Hi say="tamaño">tamaño</Hi></h1></Head>
      <Card say="todas" tone="key" style={{ left: 72, top: 1130, width: 440, padding: "16px 24px" }}>
        <span className="lab">Lo que vale la empresa</span><span style={{ display: "block", fontSize: 36 }}><b>precio × <span className="y">todas</span> las acciones</b></span>
      </Card>
      <Card say="doble" style={{ left: 532, top: 1130, width: 398, padding: "14px 22px" }}>
        <Ej /><span style={{ display: "block", fontSize: 30 }}><b>Grande</b> pesa 5 veces más que <b>Pequeña</b></span>
      </Card>
    </Frame>
  );
};
