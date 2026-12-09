// The question for the comments, over the bridge of the spread since 1998 (FRED T10Y3M), and the account's picture.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Bridge, Frame, Ground, Head, Hi, Sign, World, between, glide, prog } from "./look/curva";
import { SPREAD_Q } from "./look/curva-data";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 64, rz: 8, x: 200, y: 0, z: -1000, oy: 200 }, { rx: 62, rz: -4, x: 100, y: 0, z: -950, oy: 200 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Ground /><Bridge s={SPREAD_Q} step={11} /></World>}>
      <Head kick="Te leo"><h1 className="mid">¿Sabías que estuvo invertida <Hi say="años">más de dos años</Hi>?</h1></Head>
      <Sign style={{ position: "absolute", left: 72, top: 1290 }}>The Market Hub · Aprende</Sign>
    </Frame>
  );
};
