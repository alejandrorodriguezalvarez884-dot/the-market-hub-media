// Profit +18.0 %, profit per share +20.4 % (Apple, fiscal 2025 to 2026, SEC EDGAR): two pairs of pillars, each pair from 100.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Floor, Frame, Head, Hi, Pillar, Src, World, between, ease, glide, prog, AMBER } from "./look/mosaico";

const K = 3.4; // px per index point (2025 = 100)
export default () => {
  const t = useSeconds();
  const b = useSay("beneficio"), a = useSay("acción"), m = useSay("menos");
  const pb = ease(prog(t, b, 0.9)), pa = ease(prog(t, a, 0.9));
  const cam = between({ rx: 72, rz: -10, x: 0, y: 0, z: -560, oy: 180 }, { rx: 70, rz: 8, x: 0, y: 0, z: -580, oy: 180 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={62} />
      <Pillar x={-400} h={100 * K} color="#7a7264" w={110} />
      <Pillar x={-160} h={118.0 * K * pb} w={110} />
      <Pillar x={160} h={100 * K} color="#7a7264" w={110} opacity={pa} />
      <Pillar x={400} h={120.4 * K * pa} color={AMBER} w={110} opacity={pa} />
      <Bill x={-400} y={0} z={100 * K + 26}><span className="dl"><b>112.010 M$</b><span>2025</span></span></Bill>
      <Bill x={-160} y={0} z={118 * K * pb + 26} opacity={pb}><span className="dl"><b className="g">+18,0 %</b><span>2026</span></span></Bill>
      <Bill x={160} y={0} z={100 * K + 26} opacity={pa}><span className="dl"><b>7,46 $</b><span>2025</span></span></Bill>
      <Bill x={400} y={0} z={120.4 * K * pa + 26} opacity={pa}><span className="dl"><b className="y">+20,4 %</b><span>2026</span></span></Bill>
      <Bill x={-280} y={120} z={0} anchor="middle"><span className="mlab">Beneficio</span></Bill>
      <Bill x={280} y={120} z={0} anchor="middle" opacity={pa}><span className="mlab">Por acción</span></Bill>
    </World>}>
      <Head kick="Apple, 2025 → 2026"><h1 className="mid">El beneficio, <Hi say="menos">entre menos trozos</Hi></h1></Head>
      <Card say={m} tone="key" style={{ left: 72, right: 150, top: 1200, padding: "14px 26px" }}>
        <div className="line"><span>Beneficio neto</span><b className="up">+18,0 %</b></div>
        <div className="line"><span>Beneficio por acción</span><b className="y">+20,4 %</b></div>
      </Card>
      <Src>Apple, años fiscales 2025 y 2026: beneficio neto y beneficio por acción diluido. 10-K, SEC EDGAR. Columnas desde 0, 2025 = 100.</Src>
    </Frame>
  );
};
