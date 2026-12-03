// A bank swaps its encryption with a software update; bitcoin needs a network-wide upgrade and every holder
// to move their coins to new addresses, "a process that could take years" (Yahoo Finance, 3 Dec 2026).
// The camera goes along the bank doors, whose locks change one after another, to the single vault door.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Frame, Hall3D, Head, Hi, Src, World, between, glide, prog } from "./look/boveda";

export default () => {
  const t = useSeconds();
  const bank = useSay("banco"), btc = useSay("Bitcoin"), years = useSay("años");
  const p = glide(prog(t, btc - 0.4, 2.5));
  const cam = between({ rx: 58, rz: -6, x: -760, y: 100, z: -560, oy: 200 }, { rx: 62, rz: -26, x: 280, y: -60, z: -620, oy: 200 }, p);
  return (
    <Frame world={<World cam={cam}><Hall3D towers={0.2} labels={false} swap={prog(t, bank, 3)} turn={prog(t, btc, 9) * 0.15} /></World>}>
      <Head kick="La cerradura"><h1 className="mid">A un banco le basta <Hi say="actualización" tone="ice">una actualización</Hi></h1></Head>
      <Card say={bank} tone="ice" style={{ left: 72, top: 1030, width: 860 }}>
        <span className="lab">Un banco</span>
        <span className="serif" style={{ color: "#f3f6fb" }}>Cambia su cifrado con <b>una actualización</b>.</span>
      </Card>
      <Card say={btc} tone="amber" style={{ left: 72, top: 1200, width: 860 }}>
        <span className="lab">Bitcoin</span>
        <span className="serif" style={{ color: "#f3f6fb" }}>Acuerdo de toda la red, y <b>cada dueño</b> mueve sus monedas.</span>
        {t >= years - 0.2 && <small style={{ color: "#ffd27a" }}>Puede llevar años.</small>}
      </Card>
      <Src style={{ top: 1410 }}>Yahoo Finance, 3 de diciembre.</Src>
    </Frame>
  );
};
