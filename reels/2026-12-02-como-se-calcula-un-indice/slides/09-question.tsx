// The question for the comments, over the balance tipped by price, and the account's picture to close.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Balance, Frame, Ground, Head, Hi, Sign, World, between, glide, prog } from "./look/bascula";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 68, rz: -18, x: 0, y: 0, z: -720, oy: 220 }, { rx: 66, rz: -30, x: 0, y: 0, z: -680, oy: 220 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Ground /><Balance mode={1} tags={false} /></World>}>
      <Head kick="Te leo"><h1 className="mid">¿Tiene sentido pesar por el <Hi say="precio">precio</Hi> de una acción?</h1></Head>
      <Sign style={{ position: "absolute", left: 72, top: 1290 }}>The Market Hub · Aprende</Sign>
    </Frame>
  );
};
