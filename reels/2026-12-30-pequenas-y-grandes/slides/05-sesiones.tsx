// The last year: the Russell moved more than the S&P in 167 of 251 sessions; on average 0.94 % a day against 0.72 % (Yahoo
// Finance, 252 daily closes). Two tide posts on a pier, as tall as each average move (1 % = 400 px).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Frame, Head, Hi, Num, Pier, Post, Src, Water, World, between, ease, glide, prog } from "./look/puerto";

const PX = 400;
export default () => {
  const t = useSeconds();
  const m = useSay("media"), c = useSay("ciento");
  const g = ease(prog(t, m, 1.0));
  const cam = between({ rx: 66, rz: -16, x: 0, y: 0, z: -620, oy: 250 }, { rx: 68, rz: 10, x: 0, y: 0, z: -640, oy: 250 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}>
      <Water amp={0.6} />
      <Pier x={-420} y={-120} w={840} d={240} />
      <Post x={-170} y={0} h={30 + 0.715 * PX * g} color="#2e4a6e" />
      <Post x={170} y={0} h={30 + 0.937 * PX * g} color="#e08a00" />
      <Bill x={-170} y={0} z={30 + 0.715 * PX * g + 24} opacity={g}><span className="dl"><b>0,72 %</b><span>S&amp;P 500</span></span></Bill>
      <Bill x={170} y={0} z={30 + 0.937 * PX * g + 24} opacity={g}><span className="dl"><b className="y">0,94 %</b><span>Russell 2000</span></span></Bill>
    </World>}>
      <Head kick="El último año"><h1>Se mueve más <Hi say="siempre">casi siempre</Hi></h1></Head>
      <Card say={c} tone="key" style={{ left: 72, right: 150, top: 1110, padding: "14px 26px" }}>
        <span className="lab">Sesiones en que el Russell se movió más</span>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}><Num to={167} say={c} className="num" style={{ fontSize: 96, color: "#fff" }} /><span style={{ fontSize: 44, color: "#b3a993", fontWeight: 800 }}>de 251</span></div>
      </Card>
      <Src style={{ top: 1345 }}>Variación diaria media, en valor absoluto, de los 252 cierres del 30 dic. 2025 al 30 dic. 2026 (hoy, a las 18:06). Yahoo Finance.</Src>
    </Frame>
  );
};
