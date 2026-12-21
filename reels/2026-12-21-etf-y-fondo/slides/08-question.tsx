// The question for the comments, over the crate, and the account's picture.
import React from "react";
import { useSeconds } from "@mh/kit";
import { ANT, Frame, Head, Hi, Hundred, Sign, World, between, glide, prog } from "./look/cesta";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 64, rz: -30, x: 0, y: 0, z: -220, oy: 190 }, { rx: 60, rz: -14, x: 0, y: 0, z: -260, oy: 190 }, glide(prog(t, 0, 6)));
  return (
    <Frame world={<World cam={cam}><Hundred special={{ 45: { color: ANT, logo: "anthropic" } }} /></World>}>
      <Head kick="Te leo"><h1 className="mid">¿Sabes qué empresas lleva <Hi say="dentro">dentro</Hi> tu fondo o tu ETF?</h1></Head>
      <Sign style={{ position: "absolute", left: 72, top: 1290 }}>The Market Hub · Aprende</Sign>
    </Frame>
  );
};
