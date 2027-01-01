// The question for the comments, over the pizza, and the account's picture.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Board, Frame, Head, Hi, Pizza, Sign, World, between, glide, prog } from "./look/pizza";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 52, rz: 8, x: 0, y: 0, z: -880, oy: -30 }, { rx: 50, rz: -8, x: 0, y: 0, z: -880, oy: -30 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<World cam={cam}><Board /><Pizza n={8} gap={10} /></World>}>
      <Head kick="Te leo"><h1 className="mid">¿Por qué se <Hi say="celebra">celebra</Hi> un split?</h1></Head>
      <Sign style={{ position: "absolute", left: 72, top: 1290 }}>The Market Hub · Aprende</Sign>
    </Frame>
  );
};
