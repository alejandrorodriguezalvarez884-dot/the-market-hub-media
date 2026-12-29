// Hook: USA Rare Earth at 7.26 $ at 18:06 Madrid, +5.3 % on Monday's 6.895 $ and +62.8 % on the 4.46 $
// close of 16 Dec, nine sessions ago (Yahoo Finance). Readable without sound from frame 0: the
// headline, today's figure and the lit columns of the rebound at the end of the ridge.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Block, BX, Card, DAYS, DayTag, Dust, Frame, GRN, ICEC, Ground, Head, Hi, Ridges, Sign, Src, Tag, World, between, clamp, dx, ease, glide, hm, hu, idx, mix, prog, BK, N, REB, YM, YU } from "./look/cantera";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 70, rz: -26, x: 750, y: 0, z: -650, oy: 250 }, { rx: 66, rz: -38, x: 650, y: 0, z: -760, oy: 250 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<><World cam={cam}><Ground><Ridges /></Ground>
      <DayTag date="2026-12-29" tone="amb">+63 %<small>en 9 sesiones</small></DayTag></World><Dust /></>}>
      <Head kick="Martes 29 de diciembre · tierras raras" tone="amber"><h1>Las tierras raras <Hi tone="amber">vuelven a subir</Hi></h1></Head>
      <Card tone="amber" style={{ left: 72, top: 1080, width: 470 }}>
        <span className="lab">USA Rare Earth hoy</span>
        <span className="num sm">7,26 $</span>
        <small>+5,3 % · 18:06 de España</small>
      </Card>
      <Card say="sesenta" style={{ left: 570, top: 1080, width: 410 }}>
        <span className="lab">Desde el 16 dic</span>
        <span className="num sm">+62,8 %</span>
        <small>de 4,46 a 7,26 $</small>
      </Card>
      <div className="legend" style={{ position: "absolute", left: 72, top: 1300 }}><span><i style={{ background: "#e8893a" }} />USA Rare Earth</span><span><i style={{ background: "#9a6cff" }} />MP Materials</span></div>
      <Src>Cada columna, un cierre (cada tres sesiones; desde el 16 de diciembre, cada día) frente al más alto del año de cada acción. Yahoo Finance.</Src>
    </Frame>
  );
};
