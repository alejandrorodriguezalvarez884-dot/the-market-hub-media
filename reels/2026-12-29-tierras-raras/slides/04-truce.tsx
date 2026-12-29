// The test: at 15:50 New York on Wednesday 23 Dec, Scott Bessent announced that the truce with China
// is extended from 10 Jan to 10 Jul 2027; that day USA Rare Earth went from +19.09 % to +4.30 % and MP
// Materials from +7.37 % to −1.84 % (Stock Titan, 24 Dec). The column of the 23rd starts at the height
// of the day's high gain (on the 22nd's close of 5.58 $ and 40.83 $) and sinks to the close.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Block, BX, Card, DAYS, DayTag, Dust, Frame, GRN, ICEC, Ground, Head, Hi, Ridges, Sign, Src, Tag, World, between, clamp, dx, ease, glide, hm, hu, idx, mix, prog, BK, N, REB, YM, YU } from "./look/cantera";

export default () => {
  const t = useSeconds();
  const fell = useSay("pasó"), mpf = useSay("MP");
  const pu = ease(prog(t, fell, 1.2)), pm = ease(prog(t, mpf, 1.2));
  const u = mix(5.58 * 1.1909, 5.58 * 1.043, pu), m = mix(40.83 * 1.0737, 40.83 * 0.9816, pm);
  const cam = between({ rx: 70, rz: -24, x: dx(REB + 4), y: -20, z: -380, oy: 150 }, { rx: 67, rz: -34, x: dx(REB + 5), y: -20, z: -300, oy: 150 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<><World cam={cam}><Ground><Ridges dim={1} over={{ "2026-12-23": [u, m] }} /></Ground>
      <Tag x={dx(idx("2026-12-23"))} y={YU + 35} z={hu(u) + 24} tone={pu > 0.5 ? "red" : "amb"} small>{pu > 0.5 ? "+4,30 %" : "+19,09 %"}</Tag>
      <Tag x={dx(idx("2026-12-23"))} y={YM + 35} z={hm(m) + 24} tone="vio" small>{pm > 0.5 ? "−1,84 %" : "+7,37 %"}</Tag></World><Dust n={30} /></>}>
      <Head kick="La prueba · miércoles 23" tone="amber"><h1>Llega la tregua, <Hi say="minutos" tone="down">se desinflan</Hi></h1></Head>
      <Card tone="key" style={{ left: 72, top: 1090, width: 900, padding: "16px 26px" }}>
        <span className="lab">15:50 de Nueva York · Scott Bessent</span>
        <span className="serif" style={{ fontSize: 36, lineHeight: 1.1 }}>Tregua con China <b>hasta el 10 de julio</b></span>
      </Card>
      <Card say={fell} style={{ left: 72, top: 1240, width: 900, padding: "8px 26px" }}>
        <div className="line"><span>USA Rare Earth, en el día</span><b className="down">+19,09 % → +4,30 %</b></div>
        <div className="line"><span>MP Materials, en el día</span><b className="down">{pm > 0 ? "+7,37 % → −1,84 %" : "+7,37 % → …"}</b></div>
      </Card>
      <Src style={{ top: 1385 }}>La columna del 23 sube hasta lo que llegó a ganar ese día y baja a su cierre. Stock Titan, 24 de diciembre; Yahoo Finance.</Src>
    </Frame>
  );
};
