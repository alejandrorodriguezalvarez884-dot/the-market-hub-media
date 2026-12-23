// The real figures: the five sector towers, 6 October 2026 = 100, today at 18:06 (Yahoo Finance). Each label lights with
// the voice; the ring at 100 shows what each lost or won. The whole index in a card.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Floor, Frame, Head, Hi, PXV, SECTORS, Src, Tower, World, between, ease, es, glide, prog, towerX } from "./look/barrio";

const CUE = ["Tecnología", "Energía", "Eléctricas", "Consumo", "inmobiliario"];
export default () => {
  const t = useSeconds();
  const cues = CUE.map((c) => useSay(c));
  const idx = useSay("índice");
  const cam = between({ rx: 74, rz: -10, x: -150, y: 0, z: -420, oy: 360 }, { rx: 72, rz: 6, x: 150, y: 0, z: -420, oy: 360 }, glide(prog(t, 0.5, 11)));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={60} />
      {SECTORS.map((s, i) => {
        const g = ease(prog(t, cues[i] - 0.1, 0.5));
        return <React.Fragment key={s.key}>
          <Tower i={i} />
          <Bill x={towerX(i)} y={0} z={s.v * PXV + 26} opacity={0.25 + 0.75 * g} scale={0.9 + 0.1 * g}>
            <span className="tw"><b className={s.pct < 0 ? "down" : "up"}>{s.pct > 0 ? "+" : ""}{es(s.pct, 1)} %</b><span>{s.name}</span></span>
          </Bill>
        </React.Fragment>;
      })}
      <Bill x={towerX(4) + 140} y={0} z={100 * PXV + 10}><span className="zt soft">100 = 6 oct.</span></Bill>
    </World>}>
      <Head kick="Fondos de sector del S&P 500"><h1 className="mid">Cada torre, <Hi>100</Hi> el 6 de octubre</h1></Head>
      <Card say={idx} tone="key" style={{ left: 72, right: 150, top: 1200, padding: "14px 26px" }}>
        <span className="lab">S&P 500 entero</span><b>−6,2 %</b>: 7.818,93 → 7.333,69 puntos
      </Card>
      <Src>XLK, XLE, XLU, XLP y XLRE (State Street), cierre del 6 de octubre frente a hoy a las 18:06 de España. Yahoo Finance.</Src>
    </Frame>
  );
};
