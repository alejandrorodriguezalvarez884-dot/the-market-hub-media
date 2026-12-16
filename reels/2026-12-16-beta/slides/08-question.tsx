// The question for the comments, over today's harbour (Yahoo Finance, 18:06 in Spain), and the account's picture.
import React from "react";
import { useSeconds } from "@mh/kit";
import { Frame, Harbour, Head, Hi, Sign, Tag, World, between, glide, prog } from "./look/ola";

export default () => {
  const t = useSeconds();
  const cam = between({ rx: 62, rz: 12, x: 0, y: -40, z: -700, oy: 230 }, { rx: 60, rz: -6, x: 0, y: -40, z: -650, oy: 230 }, glide(prog(t, 0, 8)));
  return (
    <Frame world={<World cam={cam}><Harbour px={60} step={0.5} gauge={[-2, 2.5]} sea={0.66} boats={[
      { move: 0.66, hull: "ink", label: <Tag name="S&P 500" /> },
      { move: 0.50, hull: "green", label: <Tag name="Nvidia" tone="green" /> },
      { move: 0.01, hull: "red", label: <Tag name="Coca-Cola" tone="red" /> },
    ]} /></World>}>
      <Head kick="Te leo"><h1 className="mid">¿Quién tiene la beta <Hi say="alta">más alta</Hi> del S&P 500?</h1></Head>
      <Sign style={{ position: "absolute", left: 72, top: 1290 }}>The Market Hub · Aprende</Sign>
    </Frame>
  );
};
