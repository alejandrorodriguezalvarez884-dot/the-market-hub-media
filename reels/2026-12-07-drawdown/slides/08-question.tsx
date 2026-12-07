// The question for the comments, over the staircase, and the account's picture to close.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Frame, Ground, Head, Hi, Pairs, Sign, World, between, glide, prog } from "./look/pozo";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 62, rz: -10, x: 0, y: 0, z: -1200, oy: 140 }, { rx: 60, rz: -20, x: 0, y: 0, z: -1150, oy: 140 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Ground /><Pairs /></World>}>
      <Head kick="Te leo"><h1 className="mid">¿Sabías que tras −50 % hay que <Hi say="cien">subir un 100 %</Hi>?</h1></Head>
      <Sign style={{ position: "absolute", left: 72, top: 1290 }}>The Market Hub · Aprende</Sign>
    </Frame>
  );
};
