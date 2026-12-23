// The concept: sector rotation, money leaving some sectors and going into others. The five towers of the street rise in
// turn; the S&P 500 splits into eleven sectors (Fidelity).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Floor, Frame, Head, Hi, PXV, SECTORS, Src, Tower, World, between, ease, glide, prog, towerX } from "./look/barrio";

export default () => {
  const t = useSeconds();
  const r = useSay("rotación"), o = useSay("once");
  const cam = between({ rx: 68, rz: 16, x: 0, y: 0, z: -420, oy: 330 }, { rx: 70, rz: -8, x: 0, y: 0, z: -440, oy: 330 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={60} />
      {SECTORS.map((s, i) => {
        const g = ease(prog(t, o - 0.4 + i * 0.25, 0.8));
        return <React.Fragment key={s.key}>
          <Tower i={i} grow={0.15 + 0.85 * g} ring={0} dim={0.4 + 0.6 * g} />
          <Bill x={towerX(i)} y={0} z={s.v * PXV * (0.15 + 0.85 * g) + 24} opacity={g}><span className="zt soft">{s.key}</span></Bill>
        </React.Fragment>;
      })}
    </World>}>
      <Head kick="El concepto"><h1><Hi say="rotación">Rotación</Hi> sectorial</h1></Head>
      <Card say={r} tone="key" style={{ left: 72, right: 150, top: 1150, padding: "18px 26px" }}>
        <span className="lab">Rotar</span>El dinero <b>sale</b> de unos sectores y <b>entra</b> en otros, con el tiempo.
      </Card>
      <Src>Fidelity, «An introduction to sector rotation strategies». El S&P 500, en 11 sectores; aquí, cinco de sus fondos.</Src>
    </Frame>
  );
};
