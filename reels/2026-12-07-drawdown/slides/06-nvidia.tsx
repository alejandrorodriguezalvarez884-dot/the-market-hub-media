// Nvidia now: 130.59 $ at 18:06 in Spain against 239.24 $ on 6 Oct 2026 (Yahoo Finance). It warned today that its
// quarterly report will be late and that it found material weaknesses in its internal control (StockTitan).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Logo, Ridge, Src, World, between, glide, prog } from "./look/pozo";
import { NVDA_DAILY } from "./look/pozo-data";

export default () => {
  const t = useSeconds();
  const tarde = useSay("avisa");
  const n = NVDA_DAILY.length;
  const cam = between({ rx: 68, rz: 14, x: 200, y: 0, z: -1300, oy: -60 }, { rx: 64, rz: 4, x: 60, y: 0, z: -1550, oy: -60 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground /><Ridge s={NVDA_DAILY} step={26} k={2} glass={1}
      marks={[{ i: 0, text: "239,24 $", tone: "amb" }, { i: n - 1, text: "130,59 $", tone: "red" }]} /></World>}>
      <Head kick="Hoy"><h1 className="mid"><Logo name="nvidia" h={64} style={{ marginRight: 14 }} />Nvidia, en el <Hi say="pozo">pozo</Hi></h1></Head>
      <Card say="dólares" tone="down" style={{ left: 72, top: 1090, width: 420, padding: "16px 22px" }}>
        <span className="lab">A las 18:06 h</span><span className="num mid">130,59 $</span><small>Máximo: 239,24 $, 6 oct.</small>
      </Card>
      <Card say="avisa" style={{ left: 512, top: 1090, width: 418, padding: "16px 22px" }}>
        <span className="lab">Su aviso de hoy</span><b style={{ fontSize: 32, lineHeight: 1.18 }}>Cuentas del trimestre con retraso y fallos de control interno</b>
      </Card>
      <Src>Yahoo Finance (cierres diarios y precio a las 18:06 h de España); StockTitan, 7 de diciembre de 2026.</Src>
    </Frame>
  );
};
