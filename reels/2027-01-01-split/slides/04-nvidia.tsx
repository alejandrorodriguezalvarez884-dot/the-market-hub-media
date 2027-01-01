// Nvidia's ten-for-one split, June 2024: a row of price columns for its closes from 3 to 14 June as they traded
// (Yahoo Finance, the adjusted closes before 10 June multiplied back by 10); 1,208.88 $ on Friday 7 and an open of 120.37 $ on Monday 10.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Col, Floor, Frame, Head, Hi, Logo, Src, World, between, ease, glide, prog } from "./look/pizza";
import { NV_CLOSE, NV_DAYS } from "./look/data";

const PX = 0.5, STEP = 96, X0 = -((NV_CLOSE.length - 1) * STEP) / 2;
export default () => {
  const t = useSeconds();
  const v = useSay("viernes"), l = useSay("lunes");
  const grow = ease(prog(t, 0.2, 1.4));
  const after = ease(prog(t, l - 0.2, 0.8));
  const cam = between({ rx: 62, rz: -14, x: 110, y: 0, z: -780, oy: 180 }, { rx: 64, rz: -4, x: 150, y: 0, z: -780, oy: 180 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}>
      <Floor />
      {NV_CLOSE.map((c, i) => {
        const shown = i < 5 ? grow : after;
        return <Col key={i} x={X0 + i * STEP} h={Math.max(0.1, c * PX * shown)} color={i === 4 ? "#e08a00" : "#76b900"} />;
      })}
      {NV_DAYS.map((d, i) => <Bill key={d} x={X0 + i * STEP} y={70} z={0} anchor="middle" opacity={i < 5 ? 1 : after}><span className="tickl" style={{ fontSize: 20 }}>{d}</span></Bill>)}
      <Bill x={X0 + 4 * STEP} y={0} z={NV_CLOSE[4] * PX * grow + 20} opacity={ease(prog(t, v, 0.5))}><span className="sl y">1.208,88 $</span></Bill>
      <Bill x={X0 + 5 * STEP} y={0} z={NV_CLOSE[5] * PX * after + 20} opacity={after}><span className="sl">121,79 $</span></Bill>
    </World>}>
      <Head kick="Nvidia · junio de 2024"><h1>Cada acción, <Hi say="diez">partida en diez</Hi></h1></Head>
      <Card say={l} tone="key" style={{ left: 72, right: 150, top: 1210, padding: "14px 26px" }}>
        <div className="line"><span style={{ display: "flex", alignItems: "center", gap: 14 }}><Logo name="nvidia" h={42} />Cierre del viernes 7</span><b>1.208,88 $</b></div>
        <div className="line"><span>Apertura del lunes 10</span><b className="y">120,37 $</b></div>
      </Card>
      <Src style={{ top: 1410 }}>Cierres del 3 al 14 de junio de 2024, tal como cotizaron (Yahoo Finance los da divididos por 10 antes del 10). Split anunciado por NVIDIA el 22 de mayo.</Src>
    </Frame>
  );
};
