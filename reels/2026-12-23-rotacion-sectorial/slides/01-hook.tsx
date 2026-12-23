// The hook: since the tech fund's highest close (6 October), tech −18.4 % and consumer staples +8.1 %. Two towers of the
// street, standing from frame 0, each as tall as its price with 6 October = 100, with the ring at 100 (Yahoo Finance, 18:06).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Floor, Frame, Head, Hi, PXV, SECTORS, Src, Tower, World, between, ease, glide, prog, towerX } from "./look/barrio";

export default () => {
  const t = useSeconds();
  const c = useSay("consumo");
  const cam = between({ rx: 72, rz: -14, x: 0, y: 0, z: -260, oy: 330 }, { rx: 70, rz: 4, x: 0, y: 0, z: -300, oy: 330 }, glide(prog(t, 0, 9)));
  const g = ease(prog(t, c - 0.3, 0.8));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={60} />
      <Tower i={0} />
      <Tower i={3} grow={0.05 + 0.95 * g} ring={g} dim={g} />
      <Bill x={towerX(0)} y={0} z={SECTORS[0].v * PXV + 30}><span className="zt down">Tecnología −18,4 %</span></Bill>
      <Bill x={towerX(3)} y={0} z={SECTORS[3].v * PXV + 30} opacity={g}><span className="zt up">Consumo básico +8,1 %</span></Bill>
    </World>}>
      <Head kick="Desde el 6 de octubre"><h1>La tecnología <Hi tone="down">baja</Hi>, el súper <Hi say="consumo" tone="up">sube</Hi></h1></Head>
      <Card tone="down" style={{ left: 72, top: 1180, width: 420, padding: "14px 22px" }}>
        <span className="lab">Fondo tecnología · XLK</span><span className="num sm">−18,4 %</span><small>202,00 $ → 164,89 $</small>
      </Card>
      <Card say={c} tone="up" style={{ left: 512, top: 1180, width: 418, padding: "14px 22px" }}>
        <span className="lab">Consumo básico · XLP</span><span className="num sm">+8,1 %</span><small>81,80 $ → 88,40 $</small>
      </Card>
      <Src>Fondos de sector del S&P 500. Cierre del 6 de octubre, el más alto del XLK, frente a hoy a las 18:06 de España. Yahoo Finance.</Src>
    </Frame>
  );
};
