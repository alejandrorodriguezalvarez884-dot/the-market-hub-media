// The thesis, said as the reel's own opinion. The camera rises over the whole channel.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Card, Channel, Frame, Head, Hi, World, between, glide, prog } from "./look/estrecho";

export default () => {
  const t = useSeconds();
  const fear = useSay("asusta");
  const cam = between({ rx: 68, rz: -20, x: -700, y: 0, z: -1100, oy: 50 }, { rx: 72, rz: -30, x: -760, y: 0, z: -1250, oy: 70 }, glide(prog(t, 0, 11)));
  return (
    <Frame world={<World cam={cam}><Channel /></World>}>
      <Head kick="Nuestra opinión"><h1>La bolsa ha aprendido <Hi say="vivir" tone="amber">a vivir con Ormuz</Hi></h1></Head>
      <Card say={fear} tone="key" style={{ left: 72, top: 1200, width: 860 }}>
        <span className="lab">Lo que la asusta</span>
        <span className="serif">No el petróleo caro por sí solo, sino lo que haga con <b>la inflación</b> y con <b>los tipos</b>.</span>
      </Card>
    </Frame>
  );
};
