// Today: Apple and the S&P 500 at 18:06 in Madrid against Thursday's close (Yahoo Finance); the street of towers behind.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Floor, Frame, Head, Hi, Logo, SHARES, SPX, Src, Towers, World, between, ease, glide, prog, towerX } from "./look/mosaico";

export default () => {
  const t = useSeconds();
  const s = useSay("quinientos"), r = useSay("recompra");
  const last = SHARES.length - 1;
  const cam = between({ rx: 72, rz: 10, x: 60, y: 0, z: -1250, oy: 180 }, { rx: 70, rz: -6, x: 40, y: 0, z: -1250, oy: 180 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={92} w={4200} d={3000} />
      <Towers dim />
      <Bill x={towerX(last)} y={0} z={SHARES[last][1] * SPX + 30}><span className="dl"><b className="y">14.532 M</b><span>Acciones hoy</span></span></Bill>
    </World>}>
      <Head kick="Hoy, 18:06 de Madrid"><h1><Logo name="apple" h={70} style={{ marginRight: 16, verticalAlign: "-6px" }} />Apple <Hi tone="down">−0,43 %</Hi></h1></Head>
      <Card tone="key" style={{ left: 72, right: 150, top: 1110, padding: "14px 26px" }}>
        <div className="line"><span>Apple</span><b className="down">344,17 $ · −0,43 %</b></div>
        {t >= s - 0.2 && <div className="line"><span>S&amp;P 500</span><b className="down">7.404,84 · −0,35 %</b></div>}
        {t >= r - 0.2 && <div className="line"><span>La recompra cambia</span><b className="y">los trozos</b></div>}
      </Card>
      <Src>Frente al cierre del jueves 24 de diciembre (el 25, cerrado). Yahoo Finance, 28 dic. 2026, 18:06 de Madrid.</Src>
    </Frame>
  );
};
