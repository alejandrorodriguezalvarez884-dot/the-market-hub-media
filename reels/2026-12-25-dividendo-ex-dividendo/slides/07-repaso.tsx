// The recap: the cake and the plate again; the money changes pocket.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Cake, Card, Floor, Frame, Head, Hi, Plate, World, between, ease, glide, prog } from "./look/tarta";

export default () => {
  const t = useSeconds();
  const s = useSay("pasa"), l = useSay("accionista"), m = useSay("menos"), b = useSay("bolsillo");
  const out = glide(prog(t, s, 1.6));
  const cam = between({ rx: 58, rz: 20, x: 220, y: 60, z: -300, oy: 150 }, { rx: 62, rz: -8, x: 220, y: 60, z: -320, oy: 150 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}>
      <Floor step={60} />
      <Cake cut={7} out={out} dx={330} dy={170} />
      <Plate x={395} y={235} />
      <Bill x={-130} y={-60} z={170} opacity={ease(prog(t, s, 0.5))}><span className="zt">Empresa</span></Bill>
      <Bill x={395} y={235} z={180} opacity={ease(prog(t, l, 0.5))}><span className="zt amb">Accionistas</span></Bill>
    </World>}>
      <Head kick="Repaso"><h1>El dinero <Hi say="bolsillo">cambia de bolsillo</Hi></h1></Head>
      <Card say={m} tone="key" style={{ left: 72, right: 150, top: 1180, padding: "14px 26px" }}>
        <div className="line"><span>Acción</span><b className="y">algo menos</b></div>
        {t >= b - 0.2 && <div className="line"><span>Accionista</span><b className="y">el dividendo</b></div>}
      </Card>
    </Frame>
  );
};
