// Wednesday 16 Dec: Xinhua says Trump and Xi agreed to cooperate on chips (HKFP). Closes, Wednesday
// against Tuesday: Nvidia +3.4 %, AMD +9.3 %, Micron +7.9 %, SMH +5.5 % (Yahoo Finance).
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Closes, Crossing, Day, DayTag, Frame, Ground, Head, Hi, Logo, Sign, Src, Tag, World, between, ease, es, glide, prog, yx, yz, NV, PEAK_I, LOW_I, NOW_I, GX, DAYS } from "./look/aduana";

export default () => {
  const t = useSeconds();
  const dijo = useSay("dijo"), amd = useSay("AMD");
  const cam = between({ rx: 66, rz: -16, x: 900, y: 150, z: -750, oy: 300 }, { rx: 64, rz: -8, x: 1150, y: 120, z: -800, oy: 300 }, glide(prog(t, 0, 10)));
  return (
    <Frame world={<World cam={cam}><Ground><Closes opacity={0.4} /><Crossing open={0.15 + 0.85 * ease(prog(t, dijo, 2.5))} roll={ease(prog(t, dijo + 1, 4))} /><Day d={0} /><Day d={1} grow={prog(t, amd - 0.3, 1.2)} /></Ground>
      {[0, 1, 2, 3].map((k) => <DayTag key={k} d={1} k={k} opacity={ease(prog(t, amd + 0.6 + k * 0.15, 0.5))} />)}</World>}>
      <Head kick="Miércoles 16 · Xinhua" tone="up"><h1>Trump y Xi, <Hi say="cooperar" tone="up">cooperar en chips</Hi></h1></Head>
      <Card say="Micron" tone="up" style={{ left: 72, top: 1120, width: 860 }}>
        <span className="lab">Al cierre del miércoles</span>
        <div className="line"><span><Logo name="amd" h={36} /> AMD</span><b className="up">+9,3 %</b></div>
        <div className="line"><span><Logo name="micron" h={36} /> Micron</span><b className="up">+7,9 %</b></div>
      </Card>
      <Src>Xinhua, vía Hong Kong Free Press (16 de diciembre), tras la cena del G20 de Miami. Barras: cambio en el día. SMH: fondo VanEck Semiconductor. Yahoo Finance.</Src>
    </Frame>
  );
};
