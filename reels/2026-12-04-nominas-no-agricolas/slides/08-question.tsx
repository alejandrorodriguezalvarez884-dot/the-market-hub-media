// The question for the comments, over the town, and the account's picture to close.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Frame, Ground, Head, Hi, Houses, Offices, Sign, World, between, glide, prog } from "./look/barrio";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 66, rz: -14, x: 0, y: 0, z: -1200, oy: 220 }, { rx: 64, rz: -28, x: 0, y: 0, z: -1150, oy: 220 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Ground /><Offices lit={1} /><Houses lit={1} /></World>}>
      <Head kick="Te leo"><h1 className="mid">¿Qué miras primero: las <Hi say="nóminas">nóminas</Hi> o el <Hi say="paro">paro</Hi>?</h1></Head>
      <Sign style={{ position: "absolute", left: 72, top: 1290 }}>The Market Hub · Aprende</Sign>
    </Frame>
  );
};
