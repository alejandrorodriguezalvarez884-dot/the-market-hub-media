// The close: the camera pulls back over the whole calendar while the question is asked.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Banner, Card, Frame, Ground, Head, Hi, Logo, Pillars, Rail, Sign, Src, Stacks, Tag, Tiles, World, between, clamp, cx, cz, ease, glide, prog, DAYS, MSCI_I, NDX_I, MON_I, NOW_I } from "./look/calendario";

export default () => {
  const t = useSeconds();
  const read = useSay("leo");
  const cam = between({ rx: 64, rz: -26, x: 300, y: 60, z: -1800, oy: 380 }, { rx: 58, rz: -36, x: 300, y: 60, z: -2300, oy: 380 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Ground><Tiles lit={1} /><Pillars /><Rail opacity={0.6} /><Stacks /></Ground></World>}>
      <Head kick="Anthropic, su primer mes"><h1>¿La <Hi say="empresa" tone="ice">empresa</Hi> o el <Hi say="calendario" tone="amber">calendario</Hi>?</h1></Head>
      <Card say={read} style={{ left: 72, top: 1180, width: 560, padding: "18px 24px" }}>
        <Sign>Te leo en comentarios</Sign>
      </Card>
    </Frame>
  );
};
