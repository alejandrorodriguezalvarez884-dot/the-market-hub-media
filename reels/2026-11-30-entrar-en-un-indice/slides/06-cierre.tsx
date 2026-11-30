// 18 Dec 2020, Tesla's last day outside the S&P 500: 666 million shares (split-adjusted), 4.3 times the average of
// 17 Nov - 17 Dec; on Monday 21 Dec, inside, it closed at 216.62 $, −6.5 % (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Closes, DX, Frame, Ground, Head, Hi, Src, TSLA, World, between, glide, prog } from "./look/foto";

export default () => {
  const t = useSeconds();
  const lunes = useSay("lunes");
  const cam = between({ rx: 60, rz: -30, x: DX(TSLA, 21), y: 0, z: -560, oy: 100 }, { rx: 62, rz: -44, x: DX(TSLA, 23), y: 0, z: -500, oy: 100 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Ground /><Closes s={TSLA} hi={[23]} red={t > lunes ? [24] : []} dim={0.4} /></World>}>
      <Head kick="18 de diciembre de 2020"><h1 className="mid">El último día, <Hi say="cuatro">cuatro veces</Hi> más</h1></Head>
      <Card say="cuatro" tone="amber" style={{ left: 72, top: 1120, width: 460, padding: "14px 22px" }}>
        <span className="lab">Acciones negociadas</span><span className="num sm">666 M</span><small>4,3 veces la media del mes anterior</small>
      </Card>
      <Card say="lunes" tone="down" style={{ left: 552, top: 1120, width: 378, padding: "14px 22px" }}>
        <span className="lab">21 dic., ya dentro</span><span className="num sm">−6,5 %</span><small>216,62 $</small>
      </Card>
      <Src>Tesla (TSLA), Yahoo Finance; acciones ajustadas al split de 2022; media del 17 nov. al 17 dic. de 2020.</Src>
    </Frame>
  );
};
