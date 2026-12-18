// The question for the comments, over the post and the two tickets, and the account's picture.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Frame, Head, Hi, Post, Ring, Sign, Strike, Ticket, World, between, glide, prog } from "./look/umbral";

const S = { lo: 70, hi: 130, px: 8, step: 5, big: 1000 };
export default () => {
  const t = useSeconds();
  const cam = between({ rx: 62, rz: -8, x: 0, y: 0, z: -200, oy: 150 }, { rx: 60, rz: 10, x: 0, y: 0, z: -240, oy: 150 }, glide(prog(t, 0, 6)));
  return (
    <Frame world={<World cam={cam}>
      <Post s={S} />
      <Strike s={S} at={100} />
      <Ring s={S} at={85} />
      <Ticket x={350} y={-40} kind="put"><span className="row2">de una acción <b>tuya</b></span></Ticket>
    </World>}>
      <Head kick="Te leo"><h1 className="mid">¿Para qué compraría alguien una <Hi say="put">put</Hi> de una acción que ya tiene?</h1></Head>
      <Sign style={{ position: "absolute", left: 72, top: 1290 }}>The Market Hub · Aprende</Sign>
    </Frame>
  );
};
