// Today: against Tuesday's close, at 18:06 in Spain, real estate, staples and utilities up about half a point and tech
// almost flat (Yahoo Finance, five-minute bars). Short bars on the floor, one per sector, from a line at zero.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Box, Card, Floor, Frame, Head, Hi, Src, World, between, ease, es, glide, paint, prog } from "./look/barrio";

const TODAY = [
  { name: "Inmobiliario", pct: 0.61, color: "#b0533c" },
  { name: "Consumo básico", pct: 0.53, color: "#e08a00" },
  { name: "Eléctricas", pct: 0.42, color: "#13a067" },
  { name: "Energía", pct: 0.26, color: "#8a6a3a" },
  { name: "Tecnología", pct: 0.06, color: "#3c5a86" },
];
const PX = 520, W = 110, STEP = 180;
export default () => {
  const t = useSeconds();
  const a = useSay("inmobiliario"), k = useSay("tecnología");
  const cam = between({ rx: 72, rz: 10, x: 0, y: 0, z: -380, oy: 180 }, { rx: 70, rz: -8, x: 0, y: 0, z: -400, oy: 180 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={60} />
      {TODAY.map((s, i) => {
        const g = ease(prog(t, (i < 4 ? a + i * 0.3 : k) - 0.2, 0.7));
        const x = (i - 2) * STEP;
        return <React.Fragment key={s.name}>
          <Box x={x - W / 2} y={-W / 2} w={W} d={W} h={Math.max(6, s.pct * PX * g)} faces={paint(s.color)} />
          <Bill x={x} y={0} z={s.pct * PX * g + 24} opacity={g}><span className="tw"><b className="up">+{es(s.pct, 2)} %</b><span>{s.name}</span></span></Bill>
        </React.Fragment>;
      })}
    </World>}>
      <Head kick="Hoy, 18:06 en España"><h1 className="mid">El mismo orden, <Hi say="pequeño">en pequeño</Hi></h1></Head>
      <Card say={k} style={{ left: 72, right: 150, top: 1200, padding: "14px 26px" }}>
        Frente al cierre del martes. El S&P 500, <b>+0,24 %</b>.
      </Card>
      <Src>Fondos de sector del S&P 500, barras de 5 minutos de hoy frente al cierre del martes 22. Yahoo Finance, 18:06 de España.</Src>
    </Frame>
  );
};
