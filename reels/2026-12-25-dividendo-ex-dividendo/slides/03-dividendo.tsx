// What a dividend is: the company shares out part of its cash among its shareholders. Costco's: about 13,300 M$, 30 $ a share.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Cake, Card, Floor, Frame, Head, Hi, Plate, Src, World, between, ease, glide, prog } from "./look/tarta";

export default () => {
  const t = useSeconds();
  const r = useSay("reparte"), c = useSay("Costco");
  const cam = between({ rx: 60, rz: 10, x: 220, y: 60, z: -300, oy: 150 }, { rx: 64, rz: 24, x: 220, y: 40, z: -330, oy: 150 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={60} />
      <Cake cut={7} out={1} dx={330} dy={170} />
      <Plate x={395} y={235} />
      <Bill x={-130} y={-60} z={170} opacity={ease(prog(t, r - 0.2, 0.5))}><span className="zt">La caja de la empresa</span></Bill>
      <Bill x={395} y={235} z={180} opacity={ease(prog(t, r + 0.6, 0.5))}><span className="zt amb">Accionistas</span></Bill>
    </World>}>
      <Head kick="Qué es un dividendo"><h1 className="mid">La empresa <Hi say="reparte">reparte</Hi> parte de su caja</h1></Head>
      <Card say={c} tone="amber" style={{ left: 72, right: 150, top: 1130, padding: "14px 26px" }}>
        <span className="lab">Costco · dividendo especial</span>
        <div className="line"><span>Por acción</span><b className="y">30 $</b></div>
        <div className="line"><span>En total</span><b>unos 13.300 M$</b></div>
      </Card>
      <Src>Anunciado por Costco el 10 de noviembre de 2026. investingLive.</Src>
    </Frame>
  );
};
