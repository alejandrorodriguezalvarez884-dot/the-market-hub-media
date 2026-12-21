// The hook: Anthropic's first day in the Nasdaq 100. A crate of a hundred cubes, one for each company of the index, and
// Anthropic's amber cube falling into its place from frame 0. Prices at 18:06 in Spain (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { ANT, Bill, Card, Frame, Head, Hi, Hundred, Logo, Src, World, between, ease, glide, prog } from "./look/cesta";

export default () => {
  const t = useSeconds();
  const q = useSay("QQQ");
  const cam = between({ rx: 58, rz: -26, x: 0, y: 0, z: -150, oy: 170 }, { rx: 62, rz: -12, x: 0, y: 0, z: -90, oy: 170 }, glide(prog(t, 0, 8)));
  const drop = 1 - ease(prog(t, 0, 1.6));
  return (
    <Frame world={<World cam={cam}>
      <Hundred special={{ 45: { color: ANT, lift: 240 * drop, logo: "anthropic" } }} />
      <Bill x={0} y={-400} z={90} opacity={ease(prog(t, q, 0.6))}><span className="zt">QQQ · 100 empresas</span></Bill>
    </World>}>
      <Head kick="Hoy, 18:06 en España"><h1><Logo name="anthropic" h={70} style={{ marginRight: 16 }} /><Hi>Anthropic</Hi>, primer día en el Nasdaq 100</h1></Head>
      <Card tone="down" style={{ left: 72, top: 1150, width: 420, padding: "14px 22px" }}>
        <span className="lab">Anthropic</span><span className="num sm">−8,0 %</span><small>142,61 $ · viernes 155,07 $</small>
      </Card>
      <Card say={q} style={{ left: 512, top: 1150, width: 418, padding: "14px 22px" }}>
        <span className="lab">QQQ, el ETF</span><span className="num sm">−0,51 %</span><small>674,41 $ · copia el Nasdaq 100</small>
      </Card>
      <Src>Yahoo Finance, a las 18:06 de España. Un cubo, una empresa del índice.</Src>
    </Frame>
  );
};
