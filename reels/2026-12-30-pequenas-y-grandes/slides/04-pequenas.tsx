// The Russell 2000 as the boats: of the 3,000 largest US companies (Russell 3000), take away the first 1,000 (Russell 1000)
// and the next 2,000 remain (FTSE Russell). A bar of three thousand splits into one and two.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Harbour, Head, Hi, Src, Water, World, between, ease, glide, prog } from "./look/puerto";

export default () => {
  const t = useSeconds();
  const tres = useSay("tres"), quita = useSay("quita"), quedan = useSay("quedan");
  const cam = between({ rx: 58, rz: 10, x: 360, y: 0, z: -900, oy: 170 }, { rx: 62, rz: -6, x: 380, y: 0, z: -920, oy: 170 }, glide(prog(t, 0, 9)));
  const show = ease(prog(t, 0.2, 2.5));
  const cut = ease(prog(t, quita, 0.6));
  return (
    <Frame world={<World cam={cam}>
      <Water />
      <Harbour boats={48} show={show} liners={[]} />
    </World>}>
      <Head kick="Las pequeñas"><h1>Russell 2000: las <Hi say="pequeñas">2.000 siguientes</Hi></h1></Head>
      <Card say={tres} style={{ left: 72, right: 150, top: 1090, padding: "18px 26px" }}>
        <span className="lab">Las 3.000 mayores de EE. UU. · Russell 3000</span>
        <div style={{ display: "flex", height: 54, borderRadius: 8, overflow: "hidden", marginTop: 6 }}>
          <div style={{ flex: 1, background: "#2e4a6e", opacity: 1 - cut * 0.75, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 26 }}>1.000</div>
          <div style={{ flex: 2, background: "#e08a00", opacity: 0.35 + 0.65 * ease(prog(t, quedan, 0.5)), display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 26 }}>2.000</div>
        </div>
        <div style={{ display: "flex", fontSize: 23, marginTop: 8, color: "#7a7264" }}>
          <span style={{ flex: 1, textDecoration: cut > 0.5 ? "line-through" : "none" }}>Russell 1000</span><span style={{ flex: 2, color: "#e08a00", fontWeight: 800 }}>Russell 2000</span>
        </div>
      </Card>
      <Src>FTSE Russell (LSEG), índices Russell de EE. UU. El fondo IWM, que lo copia, tiene 1.976 valores (iShares, 29 dic. 2026).</Src>
    </Frame>
  );
};
