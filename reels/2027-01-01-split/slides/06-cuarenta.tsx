// The two splits: four for one in July 2021 and ten for one in June 2024, 4 x 10 = 40 (Yahoo Finance splits). 134.85 $ x 40 = 5,394 $.
// The pizza goes from one to four slices, then each quarter into ten: forty.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Board, Card, Frame, Head, Hi, Num, Pizza, Src, World, between, ease, glide, prog } from "./look/pizza";
import { NV_FACTOR, NV_LAST } from "./look/data";

export default () => {
  const t = useSeconds();
  const c4 = useSay("cuatro"), c40 = useSay("cuarenta"), r = useSay("cinco");
  const n = t < c4 - 0.1 ? 1 : t < c40 - 0.1 ? 4 : 40;
  const gap = n === 1 ? 0 : (n === 4 ? 20 : 8) * ease(prog(t, n === 4 ? c4 : c40, 0.6));
  const cam = between({ rx: 50, rz: 14, x: 0, y: 0, z: -820, oy: -30 }, { rx: 56, rz: -10, x: 0, y: 0, z: -800, oy: -30 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}>
      <Board />
      <Pizza n={n} gap={gap} />
      <Bill x={0} y={0} z={200} opacity={n > 1 ? 1 : 0}><span className="zt">× {n}</span></Bill>
    </World>}>
      <Head kick="Dos splits"><h1>Cuatro por diez, <Hi say="cuarenta">cuarenta</Hi></h1></Head>
      <Card say={c4} tone="key" style={{ left: 72, right: 150, top: 1210, padding: "14px 26px" }}>
        <div className="line"><span>Julio de 2021</span><b>4 por 1</b></div>
        <div className="line"><span>Junio de 2024</span><b>10 por 1</b></div>
        <div className="line" style={{ opacity: t >= r - 0.4 ? 1 : 0.25 }}><span>{NV_LAST.toLocaleString("es-ES")} $ × {NV_FACTOR}</span><b className="y"><Num to={NV_LAST * NV_FACTOR} from={NV_LAST} say={r} takes={1.2} className="" /> $</b></div>
      </Card>
      <Src style={{ top: 1410 }}>Splits de Nvidia y cierre del 31 de diciembre de 2026. Yahoo Finance.</Src>
    </Frame>
  );
};
