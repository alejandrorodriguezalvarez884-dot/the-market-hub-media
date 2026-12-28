// Apple's fiscal 2026: 86,390 M$ spent on buybacks, 297 million shares retired: about 2 of every 100 (SEC EDGAR, 10-K).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Bin, Box, Card, Floor, Frame, Head, Hi, Logo, Mosaic, Src, World, between, ease, glide, prog } from "./look/mosaico";

export default () => {
  const t = useSeconds();
  const g = useSay("gastó"), r = useSay("retiró");
  const lift = glide(prog(t, r - 0.2, 1.8));
  const cam = between({ rx: 60, rz: -14, x: 60, y: 0, z: -720, oy: 110 }, { rx: 58, rz: 4, x: 120, y: 0, z: -740, oy: 110 }, glide(prog(t, 0, 10)));
  const cash = ease(prog(t, g, 0.8));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={62} />
      <Mosaic out={[47, 82]} lift={lift} bx={560} by={-10} />
      <Bin x={560} y={0} />
      <Box x={-500} y={-90} w={180} d={180} h={240 * cash} faces={{ top: "#7ad3a4", front: "linear-gradient(180deg,#1fb877,#13a067)", side: "#0e7a4e" }} />
      <Bill x={-410} y={0} z={240 * cash + 30} opacity={cash}><span className="zt up">86.390 M$</span></Bill>
      <Bill x={560} y={0} z={230} opacity={ease(prog(t, r, 0.5))}><span className="zt">≈ 2 de cada 100</span></Bill>
    </World>}>
      <Head kick="Apple, año fiscal 2026"><h1><Logo name="apple" h={66} style={{ marginRight: 14, verticalAlign: "-6px" }} /><Hi say="gastó">86.390 M$</Hi> en recompras</h1></Head>
      <Card say={r} tone="key" style={{ left: 72, right: 150, top: 1170, padding: "14px 26px" }}>
        <div className="line"><span>Acciones retiradas</span><b className="y">297 M</b></div>
        <div className="line"><span>De las 14.776 M de 2025</span><b>2,0 %</b></div>
      </Card>
      <Src>Apple, 10-K del año fiscal 2026 (28 sep. 2025 a 26 sep. 2026), presentado el 3 nov. 2026. SEC EDGAR.</Src>
    </Frame>
  );
};
