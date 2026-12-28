// The question for the comments, over the square of ninety, and the account's picture.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Bin, Floor, Frame, Head, Hi, Mosaic, Sign, World, between, glide, prog } from "./look/mosaico";
import { OUT10 } from "./03-recompra";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 60, rz: 16, x: 160, y: 0, z: -560, oy: 120 }, { rx: 58, rz: -10, x: 160, y: 0, z: -580, oy: 120 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<World cam={cam}><Floor step={62} /><Mosaic mine={34} out={OUT10} lift={1} bx={560} by={-20} glow={1} /><Bin x={560} y={0} /></World>}>
      <Head kick="Te leo"><h1 className="mid">¿Dividendo o <Hi say="recomprar">recompra</Hi>? ¿Qué es más justo?</h1></Head>
      <Sign style={{ position: "absolute", left: 72, top: 1290 }}>The Market Hub · Aprende</Sign>
    </Frame>
  );
};
