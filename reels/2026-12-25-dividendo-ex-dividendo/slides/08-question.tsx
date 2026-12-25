// The question for the comments, over the cake, and the account's picture.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Cake, Floor, Frame, Head, Hi, Plate, Sign, World, between, glide, prog } from "./look/tarta";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 62, rz: 14, x: 220, y: 60, z: -360, oy: 150 }, { rx: 60, rz: -10, x: 220, y: 60, z: -380, oy: 150 }, glide(prog(t, 0, 7)));
  return (
    <Frame world={<World cam={cam}><Floor step={60} /><Cake cut={7} out={1} dx={330} dy={170} /><Plate x={395} y={235} /></World>}>
      <Head kick="Te leo"><h1 className="mid">Caja de sobra: ¿<Hi say="repartirla">repartir</Hi>, recomprar o invertir?</h1></Head>
      <Sign style={{ position: "absolute", left: 72, top: 1290 }}>The Market Hub · Aprende</Sign>
    </Frame>
  );
};
