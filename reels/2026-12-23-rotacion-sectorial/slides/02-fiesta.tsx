// The example: a party with two rooms and ten guests (made up). The guests, little blocks, walk from the left room to the
// right one with the voice: the house stays as full, one room empties and the other fills.
import React from "react";
import { useSay, useSeconds } from "@mh/kit";
import { Bill, Box, Card, Ej, Floor, Frame, Head, Hi, Room, World, between, ease, glide, paint, prog } from "./look/barrio";

const L = -260, Rr = 260;
const spot = (k: number, cx: number) => ({ x: cx - 120 + (k % 4) * 80, y: -90 + Math.floor(k / 4) * 80 });
export default () => {
  const t = useSeconds();
  const p = useSay("pasan"), v = useSay("vacía");
  const cam = between({ rx: 60, rz: -20, x: 0, y: 0, z: -260, oy: 110 }, { rx: 58, rz: 10, x: 0, y: 0, z: -280, oy: 110 }, glide(prog(t, 0, 10)));
  // ten of the twelve guests start on the left: two already in the right room
  const guests = Array.from({ length: 12 }, (_, k) => {
    const moves = k < 10;
    const m = moves ? glide(prog(t, p - 0.2 + k * 0.22, 1.1)) : 1;
    const a = spot(k, L), b = spot(moves ? k + 2 : k - 10, Rr);
    const hop = Math.sin(Math.PI * m) * 60;
    return { x: a.x + (b.x - a.x) * m, y: a.y + (b.y - a.y) * m, z: 14 + hop, k };
  });
  return (
    <Frame world={<World cam={cam}>
      <Floor step={60} />
      <Room cx={L} cy={0} w={380} d={300} color="#3c5a86" />
      <Room cx={Rr} cy={0} w={380} d={300} color="#e08a00" />
      {guests.map((g) => <Box key={g.k} x={g.x - 22} y={g.y - 22} z={g.z} w={44} d={44} h={70} faces={paint("#3d382f")} />)}
      <Bill x={L} y={-170} z={110}><span className="zt blue">Sala 1</span></Bill>
      <Bill x={Rr} y={-170} z={110}><span className="zt amb">Sala 2</span></Bill>
    </World>}>
      <Head kick="Piensa en una fiesta"><h1>La casa igual, las salas <Hi say="vacía">cambian</Hi></h1></Head>
      <Card say={p} style={{ left: 72, right: 150, top: 1170, padding: "16px 26px" }}>
        <Ej /> 12 invitados en casa. Pasan <b>10</b> de la sala 1 a la 2: la casa sigue con <b>12</b>.
      </Card>
    </Frame>
  );
};
