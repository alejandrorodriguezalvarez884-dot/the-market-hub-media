// The question for the comments, over the dam with tomorrow's gate open (FinanceFeeds, 13 Dec), and the account's picture.
import React from "react";
import { useSeconds } from "@mh/kit";
import { AntWorld, ANT, Frame, Head, Hi, Sign, World, between, glide, prog } from "./look/presa";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 62, rz: 14, x: 0, y: -60, z: -900, oy: -60 }, { rx: 60, rz: -6, x: 0, y: -60, z: -850, oy: -60 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><AntWorld rel={ANT.tranches[0]} open={[1]} /></World>}>
      <Head kick="Te leo"><h1 className="mid">¿Venderán mañana, o <Hi say="aguantarán">aguantarán</Hi>?</h1></Head>
      <Sign style={{ position: "absolute", left: 72, top: 1290 }}>The Market Hub · Aprende</Sign>
    </Frame>
  );
};
