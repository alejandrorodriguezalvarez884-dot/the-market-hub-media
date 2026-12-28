// The hook: Apple has 45 % fewer shares than in 2012 (SEC EDGAR, adjusted for its splits). The street of towers, one per
// 10-K, stands from frame 0; the camera walks from 2012 to 2026.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Floor, Frame, Head, Hi, Logo, SHARES, SPX, Src, Towers, World, between, ease, glide, prog, towerX } from "./look/mosaico";

export default () => {
  const t = useSeconds();
  const c = useSay("comprado");
  const cam = between({ rx: 70, rz: -12, x: 0, y: 0, z: -1250, oy: 230 }, { rx: 68, rz: 6, x: 60, y: 0, z: -1250, oy: 230 }, glide(prog(t, 0, 9)));
  const last = SHARES.length - 1;
  return (
    <Frame world={<World cam={cam}>
      <Floor step={92} w={4200} d={3000} />
      <Towers />
      <Bill x={towerX(0)} y={0} z={SHARES[0][1] * SPX + 30}><span className="dl"><b>26.339 M</b><span>Oct. 2012</span></span></Bill>
      <Bill x={towerX(last)} y={0} z={SHARES[last][1] * SPX + 30}><span className="dl"><b className="y">14.532 M</b><span>Oct. 2026</span></span></Bill>
      {SHARES.filter((_, i) => i % 2 === 0).map(([y], k) => (
        <Bill key={y} x={towerX(k * 2)} y={70} z={0} anchor="middle"><span className="yr">{y}</span></Bill>
      ))}
    </World>}>
      <Head kick="Acciones de Apple"><h1><Logo name="apple" h={70} style={{ marginRight: 16, verticalAlign: "-6px" }} /><Hi tone="down">45 % menos</Hi> acciones que en 2012</h1></Head>
      <Card say={c} tone="key" style={{ left: 72, right: 150, top: 1190, padding: "14px 26px" }}>
        <span className="lab">¿Quién las compró?</span>La <b className="y">propia Apple</b>: recompras
      </Card>
      <Src>Acciones en circulación de Apple en la portada de cada 10-K, ajustadas por los splits de 2014 y 2020. SEC EDGAR; Yahoo Finance.</Src>
    </Frame>
  );
};
