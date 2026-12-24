// The close: the camera pulls back over the whole field while the question is asked.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Decades, Frame, Ground, Head, Hi, Piles, Pillars, Sign, Snow, Src, Tag, World, YearTag, between, clamp, ease, glide, gx, gy, gz, pileTop, prog, PILES, TODAY } from "./look/nieve";

export default () => {
  const t = useSeconds();
  const read = useSay("leo");
  const cam = between({ rx: 62, rz: -20, x: 260, y: 300, z: -380, oy: -110 }, { rx: 52, rz: -34, x: 300, y: 60, z: -1500, oy: -70 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<><World cam={cam}><Ground><Decades /><Pillars /><Piles /></Ground></World><Snow /></>}>
      <Head kick="El rally de Navidad"><h1>¿Señal o <Hi say="calendario" tone="amber">solo calendario</Hi>?</h1></Head>
      <Card say={read} style={{ left: 72, top: 1180, width: 560, padding: "18px 24px" }}>
        <Sign>Te leo en comentarios</Sign>
      </Card>
    </Frame>
  );
};
