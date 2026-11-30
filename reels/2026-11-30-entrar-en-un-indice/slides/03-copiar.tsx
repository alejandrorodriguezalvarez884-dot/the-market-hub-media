// The index fund copies the photo: when someone enters the list, it has to buy it, and it buys at the close, just
// before the change, so as not to drift from the index. Made-up example: the newcomer slides in, the crates follow.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Ej, Frame, Ground, Head, Hi, NEW_X, Photo, World, between, glide, prog } from "./look/foto";

export default () => {
  const t = useSeconds();
  const entra = useSay("entra"), compra = useSay("compra");
  const cam = between({ rx: 62, rz: -26, x: -40, y: 0, z: -880, oy: 140 }, { rx: 60, rz: -40, x: NEW_X + 60, y: 120, z: -760, oy: 140 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground /><Photo join={prog(t, entra - 0.2, 1.4)} crates={prog(t, compra - 0.1, 2.5)} /></World>}>
      <Head kick="El fondo indexado"><h1 className="mid">No elige: <Hi say="copia">copia la foto</Hi></h1></Head>
      <Card say="entra" style={{ left: 72, top: 1150, width: 400, padding: "16px 24px" }}>
        <Ej /><span style={{ display: "block", fontSize: 31 }}>Entra alguien nuevo: el fondo <b>tiene que comprarlo</b></span>
      </Card>
      <Card say="cierre" tone="key" style={{ left: 492, top: 1150, width: 438, padding: "16px 24px" }}>
        <span className="lab">Cuándo</span><span style={{ display: "block", fontSize: 31 }}>Al <b className="y">cierre</b>, justo antes del cambio, para seguir al índice</span>
      </Card>
    </Frame>
  );
};
