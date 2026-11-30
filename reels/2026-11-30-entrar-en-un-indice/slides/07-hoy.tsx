// Today: Anthropic at 100.90 $ at 18:07 in Spain, +9.8 % on Friday's 91.88 $ and +21.6 % on the 83 $ IPO price; on
// Tuesday 24 it closed at 81.91 $, under 83 $ (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { ANT, Card, Closes, Frame, Ground, Head, Hi, Level, Logo, Src, World, between, glide, prog } from "./look/foto";

export default () => {
  const t = useSeconds();
  const martes = useSay("martes");
  const cam = between({ rx: 60, rz: -38, x: 80, y: 0, z: -720, oy: 80 }, { rx: 62, rz: -30, x: -20, y: 0, z: -760, oy: 80 }, glide(prog(t, 0, 9)));
  return (
    <Frame world={<World cam={cam}><Ground /><Closes s={ANT} hi={[5, 6]} red={t > martes ? [3] : []} dim={0.45} labels /><Level s={ANT} p={83} tone="amber" /></World>}>
      <Head kick="Hoy · 18:07 h"><h1 className="mid"><Logo name="anthropic" h={70} style={{ marginRight: 16 }} />Anthropic, a <Hi say="seis">100,90 $</Hi></h1></Head>
      <Card say="viernes" tone="up" style={{ left: 72, top: 1120, width: 280, padding: "14px 20px" }}>
        <span className="lab">Desde el viernes</span><span className="num sm" style={{ fontSize: 54 }}>+9,8 %</span>
      </Card>
      <Card say="veintiuno" tone="up" style={{ left: 372, top: 1120, width: 280, padding: "14px 20px" }}>
        <span className="lab">Desde los 83 $</span><span className="num sm" style={{ fontSize: 54 }}>+21,6 %</span>
      </Card>
      <Card say="martes" tone="down" style={{ left: 672, top: 1120, width: 258, padding: "14px 20px" }}>
        <span className="lab">Martes 24</span><span className="num sm" style={{ fontSize: 54 }}>81,91 $</span>
      </Card>
      <Src>Anthropic (ANT), un bloque por sesión; la altura empieza en 70 $; la raya, 83 $. Yahoo Finance, 30 nov., 18:07 h de España.</Src>
    </Frame>
  );
};
