// The concept: at an IPO the first investors and the staff promise not to sell for a while: the lock-up. The camera
// comes close to the wall and the locked cubes behind it (Anthropic's, FinanceFeeds, 13 Dec).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { AntWorld, Card, Frame, Head, Hi, World, between, glide, prog } from "./look/presa";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 64, rz: 24, x: 0, y: -260, z: -750, oy: -120 }, { rx: 60, rz: -10, x: 0, y: -200, z: -650, oy: -120 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><AntWorld tags={prog(t, 0.5, 1)} /></World>}>
      <Head kick="El concepto"><h1 className="mid">Una <Hi say="prometen">promesa</Hi> de no vender</h1></Head>
      <Card say="inversores" style={{ left: 72, top: 1120, width: 858, padding: "16px 22px" }}>
        <span className="lab">Al salir a bolsa</span><b style={{ fontSize: 36 }}>Primeros inversores y empleados</b>
      </Card>
      <Card say="lock-up" tone="key" style={{ left: 72, top: 1260, width: 858, padding: "16px 22px" }}>
        <b style={{ fontSize: 40 }}>Lock-up <span className="y">· periodo de bloqueo</span></b>
      </Card>
    </Frame>
  );
};
