// The question for the comments, over the barrel at today's price (77.39 $, Yahoo Finance), and the account's picture.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Barrel, Frame, Ground, Head, Hi, Sides, Sign, World, between, glide, prog } from "./look/barril";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 64, rz: 14, x: 0, y: 0, z: -1500, oy: 300 }, { rx: 62, rz: -6, x: 0, y: 0, z: -1450, oy: 300 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Ground /><Sides /><Barrel price={77.39} showVal={false} /></World>}>
      <Head kick="Te leo"><h1 className="mid">¿Quién más gana cuando <Hi say="baja">baja el petróleo</Hi>?</h1></Head>
      <Sign style={{ position: "absolute", left: 72, top: 1290 }}>The Market Hub · Aprende</Sign>
    </Frame>
  );
};
