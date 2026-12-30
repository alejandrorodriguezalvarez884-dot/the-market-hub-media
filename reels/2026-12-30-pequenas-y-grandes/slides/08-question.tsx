// The question for the comments, over the harbour, and the account's picture.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Frame, Harbour, Head, Hi, Sign, Water, World, between, glide, prog } from "./look/puerto";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 58, rz: 8, x: -40, y: 0, z: -1450, oy: 120 }, { rx: 56, rz: -6, x: -40, y: 0, z: -1450, oy: 120 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<World cam={cam}><Water /><Harbour boats={40} /></World>}>
      <Head kick="Te leo"><h1 className="mid">¿Por qué se mueve más una <Hi say="pequeña">pequeña</Hi>?</h1></Head>
      <Sign style={{ position: "absolute", left: 72, top: 1290 }}>The Market Hub · Aprende</Sign>
    </Frame>
  );
};
