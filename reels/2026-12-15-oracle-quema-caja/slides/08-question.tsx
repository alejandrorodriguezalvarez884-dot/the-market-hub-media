// The close: the camera pulls back over the whole site while the question is asked.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Contracts, Frame, Ground, Head, Hi, Logo, Site, Src, Tag, World, Year, between, ease, es, glide, prog, yx, yz, YEAR, PEAK_I, PEAK, PREV, NOW, CX, CK, RPO, REV, BX, SLAB, CAPEX, OCF, DEBT, SHARES, Sign } from "./look/obra";

export default () => {
  const t = useSeconds();
  const read = useSay("leo");
  const cam = between({ rx: 66, rz: -30, x: -300, y: 0, z: -1500, oy: 330 }, { rx: 60, rz: -36, x: -400, y: 0, z: -2000, oy: 330 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Ground><Year /><Contracts /><Site debt={1} eq={1} gap={0.4} /></Ground></World>}>
      <Head kick="Oracle y la bolsa"><h1>¿Pesan más <Hi say="contratos" tone="ice">los contratos</Hi> o <Hi say="caja" tone="down">la caja</Hi>?</h1></Head>
      <Card say={read} style={{ left: 72, top: 1180, width: 560, padding: "18px 24px" }}>
        <Sign>Te leo en comentarios</Sign>
      </Card>
    </Frame>
  );
};
