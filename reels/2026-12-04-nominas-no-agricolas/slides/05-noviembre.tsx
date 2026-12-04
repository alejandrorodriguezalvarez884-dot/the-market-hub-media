// November against October in the household survey (FRED: UNEMPLOY 7,068 -> 6,868; CE16OV 163,615 -> 163,637;
// CLF16OV 170,683 -> 170,505; thousands; BLS data).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Ground, Head, Hi, Household, Src, World, between, glide, prog } from "./look/barrio";

export default () => {
  const t = useSeconds();
  const a = useSay("doscientos"), b = useSay("veintidós");
  const c = useSay("activa");
  const cam = between({ rx: 66, rz: -14, x: -120, y: 0, z: -900, oy: 60 }, { rx: 62, rz: -24, x: 120, y: 0, z: -940, oy: 60 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Ground /><Household grow={[prog(t, a - 0.2, 1), prog(t, b - 0.2, 1), prog(t, c - 0.2, 1)]} /></World>}>
      <Head kick="Noviembre · los hogares"><h1 className="mid">Menos parados, pocos más <Hi say="ocupados">trabajando</Hi></h1></Head>
      <Card say="activa" tone="key" style={{ left: 72, top: 1150, width: 858, padding: "16px 24px" }}>
        <b style={{ fontSize: 34 }}>178.000 personas menos</b> en la población activa: ni trabajan ni buscan trabajo, así que no cuentan como parados.
      </Card>
      <Src>Encuesta a los hogares, noviembre frente a octubre de 2026, con ajuste estacional (FRED, datos del BLS).</Src>
    </Frame>
  );
};
