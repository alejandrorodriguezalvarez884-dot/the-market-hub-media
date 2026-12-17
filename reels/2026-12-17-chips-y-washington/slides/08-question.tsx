// The close: the camera pulls back over the whole crossing while the question is asked.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Card, Closes, Crossing, Day, DayTag, Frame, Ground, Head, Hi, Logo, Sign, Src, Tag, World, between, ease, es, glide, prog, yx, yz, NV, PEAK_I, LOW_I, NOW_I, GX, DAYS } from "./look/aduana";

export default () => {
  const t = useSeconds();
  const read = useSay("leo");
  const cam = between({ rx: 64, rz: -30, x: -200, y: 200, z: -2100, oy: 380 }, { rx: 58, rz: -38, x: -200, y: 200, z: -2500, oy: 380 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Ground><Closes /><Crossing open={1} roll={1} /><Day d={0} /><Day d={1} /><Day d={2} /></Ground></World>}>
      <Head kick="Los chips esta semana"><h1>¿Lo que <Hi say="venden" tone="up">venden</Hi> o lo que decide <Hi say="Washington" tone="amber">Washington</Hi>?</h1></Head>
      <Card say={read} style={{ left: 72, top: 1180, width: 560, padding: "18px 24px" }}>
        <Sign>Te leo en comentarios</Sign>
      </Card>
    </Frame>
  );
};
