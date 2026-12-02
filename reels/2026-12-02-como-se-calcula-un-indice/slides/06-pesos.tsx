// Real weights, 1 Dec 2026: in the Dow (price over the sum of the thirty closes, Yahoo Finance) Goldman 9.91 %,
// Microsoft 5.55 %, Apple 4.10 %, Nvidia 1.83 %; in the S&P 500 (State Street's SPY fund) 0.38, 5.52, 8.01 and 5.92 %.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Frame, Ground, Head, Hi, Platform, PX, Src, World, between, glide, prog } from "./look/bascula";

export default () => {
  const t = useSeconds();
  const reves = useSay("revés");
  const cam = between({ rx: 62, rz: -22, x: -PX, y: 0, z: -900, oy: 20 }, { rx: 62, rz: -30, x: PX, y: 0, z: -900, oy: 20 }, glide(prog(t, reves - 0.6, 2.2)));
  return (
    <Frame world={<World cam={cam}><Ground />
      <Platform side={-1} grow={prog(t, 0.2, 2)} /><Platform side={1} grow={prog(t, reves - 0.4, 2)} />
      <Bill x={-PX} y={300} z={0}><span className="zt">Dow Jones</span></Bill>
      <Bill x={PX} y={300} z={0}><span className="zt amb">S&P 500</span></Bill>
    </World>}>
      <Head kick="Pesos reales · 1 dic."><h1 className="mid">Mismas empresas, <Hi say="revés">otro peso</Hi></h1></Head>
      <Card say="Goldman" style={{ left: 72, top: 1150, width: 420, padding: "14px 22px" }}>
        <span className="lab">En el Dow</span>
        <div className="line"><span>Goldman · 849 $</span><b>9,9 %</b></div>
        <div className="line"><span>Nvidia · 157 $</span><b>1,8 %</b></div>
      </Card>
      <Card say="revés" tone="amber" style={{ left: 512, top: 1150, width: 418, padding: "14px 22px" }}>
        <span className="lab">En el S&P 500</span>
        <div className="line"><span>Nvidia</span><b className="y">5,9 %</b></div>
        <div className="line"><span>Goldman</span><b>0,4 %</b></div>
      </Card>
      <Src>Dow: precio entre la suma de los 30 cierres (Yahoo Finance). S&P 500: pesos del fondo SPY de State Street, que lo copia. Ambos, 1 dic. 2026.</Src>
    </Frame>
  );
};
