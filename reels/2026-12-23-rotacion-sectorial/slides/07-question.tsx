// The question for the comments, over the street, and the account's picture.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Floor, Frame, Head, Hi, SECTORS, Sign, Tower, World, between, glide, prog } from "./look/barrio";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 70, rz: 12, x: 0, y: 0, z: -420, oy: 340 }, { rx: 68, rz: -6, x: 0, y: 0, z: -460, oy: 340 }, glide(prog(t, 0, 6)));
  return (
    <Frame world={<World cam={cam}><Floor step={60} />{SECTORS.map((x, i) => <Tower key={x.key} i={i} />)}</World>}>
      <Head kick="Te leo"><h1 className="mid">¿En qué <Hi say="sala">sala</Hi> está lo que tienes, o lo que sigues?</h1></Head>
      <Sign style={{ position: "absolute", left: 72, top: 1290 }}>The Market Hub · Aprende</Sign>
    </Frame>
  );
};
