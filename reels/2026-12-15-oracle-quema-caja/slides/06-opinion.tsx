// The reel's opinion, said as one. Oracle: "fully funded for its fiscal 2027 through fiscal 2030
// investment cycle" (results of 14 Dec 2026), not counting refinancing of existing debt.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Contracts, Frame, Ground, Head, Hi, Logo, Site, Src, Tag, World, Year, between, ease, es, glide, prog, yx, yz, YEAR, PEAK_I, PEAK, PREV, NOW, CX, CK, RPO, REV, BX, SLAB, CAPEX, OCF, DEBT, SHARES, Sign } from "./look/obra";

export default () => {
  const t = useSeconds();
  const obra = useSay("obra"), dice = useSay("dice");
  const cam = between({ rx: 64, rz: -40, x: 700, y: 0, z: -1300, oy: 400 }, { rx: 60, rz: -22, x: 300, y: 0, z: -1600, oy: 400 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}><Ground><Year /><Contracts /><Site debt={1} eq={1} gap={0.4} /></Ground></World>}>
      <Head kick="Nuestra opinión" tone="amber"><h1 className="mid">La bolsa no premia la rentabilidad: <Hi say="obra" tone="amber">premia la obra pagada</Hi></h1></Head>
      <Card say={dice} tone="key" style={{ left: 72, top: 1150, width: 860 }}>
        <span className="serif" style={{ fontSize: 38, lineHeight: 1.2 }}>Oracle dice que tiene <b>financiadas sus inversiones hasta su año fiscal 2030</b>, sin contar la deuda que tenga que renovar.</span>
      </Card>
      <Src>Resultados de Oracle, 14 de diciembre de 2026. Su año fiscal acaba el 31 de mayo.</Src>
    </Frame>
  );
};
