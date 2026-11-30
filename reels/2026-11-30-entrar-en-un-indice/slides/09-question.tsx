// The question for the comments, over a wide shot of the photo, and the account's picture to close.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Frame, Ground, Head, Hi, Photo, Sign, World, between, glide, prog } from "./look/foto";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 66, rz: -24, x: 0, y: 0, z: -1050, oy: 220 }, { rx: 64, rz: -34, x: 60, y: 0, z: -1000, oy: 220 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Ground /><Photo join={1} crates={1} /></World>}>
      <Head kick="Te leo"><h1 className="mid">¿Debería un índice <Hi say="esperar">esperar más</Hi> a una recién llegada?</h1></Head>
      <Sign style={{ position: "absolute", left: 72, top: 1290 }}>The Market Hub · Aprende</Sign>
    </Frame>
  );
};
