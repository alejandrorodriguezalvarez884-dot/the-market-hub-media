// The recap: the S&P 500 the liners, the Russell 2000 the boats; the same wave moves the small ones more, up and down.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Frame, Harbour, Head, Hi, Water, World, between, glide, prog } from "./look/puerto";

export default () => {
  const t = useSeconds();
  const s = useSay("grandes"), r = useSay("pequeñas"), o = useSay("ola");
  const cam = between({ rx: 52, rz: -24, x: -40, y: 0, z: -1400, oy: 190 }, { rx: 60, rz: 12, x: -40, y: 0, z: -1400, oy: 190 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}>
      <Water amp={1.2} />
      <Harbour boats={40} amp={1.2} />
      <Bill x={-560} y={0} z={200}><span className="zt blue">S&amp;P 500</span></Bill>
      <Bill x={460} y={-120} z={160}><span className="zt amb">Russell 2000</span></Bill>
    </World>}>
      <Head kick="Repaso"><h1>Grandes, trasatlánticos. Pequeñas, <Hi say="barcas">barcas</Hi></h1></Head>
      <Card say={s} style={{ left: 72, right: 150, top: 1120, padding: "14px 26px" }}>
        <div className="line"><span>S&amp;P 500</span><b>unas 500 grandes</b></div>
        {t >= r - 0.3 && <div className="line"><span>Russell 2000</span><b className="y">2.000 pequeñas</b></div>}
        {t >= o - 0.3 && <div className="line"><span>La misma ola</span><b>mueve más a las pequeñas</b></div>}
      </Card>
    </Frame>
  );
};
