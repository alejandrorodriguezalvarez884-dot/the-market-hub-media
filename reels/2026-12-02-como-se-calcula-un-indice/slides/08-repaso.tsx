// Recap over both platforms: the S&P 500 weighs by size, the Dow by the price of one share.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Frame, Ground, Head, Hi, Platform, PX, World, between, glide, prog } from "./look/bascula";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 66, rz: -20, x: 0, y: 0, z: -1500, oy: 0 }, { rx: 64, rz: -26, x: 0, y: 0, z: -1450, oy: 0 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Ground /><Platform side={-1} tags={false} /><Platform side={1} tags={false} />
      <Bill x={-PX} y={190} z={0}><span className="zt">Dow Jones</span></Bill>
      <Bill x={PX} y={190} z={0}><span className="zt amb">S&P 500</span></Bill>
    </World>}>
      <Head kick="Repaso"><h1 className="mid">Dos índices, dos <Hi say="distintos">básculas</Hi></h1></Head>
      <Card say="tamaño" style={{ left: 72, top: 1130, width: 420, padding: "16px 24px" }}>
        <span className="lab">S&P 500</span><span style={{ display: "block", fontSize: 32 }}>pesa el <b>tamaño</b> de la empresa</span>
      </Card>
      <Card say="Dow" tone="amber" style={{ left: 512, top: 1130, width: 418, padding: "16px 24px" }}>
        <span className="lab">Dow Jones</span><span style={{ display: "block", fontSize: 32 }}>pesa el <b>precio</b> de una acción</span>
      </Card>
    </Frame>
  );
};
