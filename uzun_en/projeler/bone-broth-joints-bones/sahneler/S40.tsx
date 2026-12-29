// Sahne 40 — kutuyu çevir, bardak başına oku: sağda liste, görselde işaretler.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(1, "Turn the box")} capa={[960, 700]} konum={[1080, 900]} metin="TURN IT AROUND" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "big mug")} capa={[330, 500]} konum={[190, 210]} metin="BIG MUG" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "two cups")} capa={[540, 800]} konum={[190, 910]} metin="TWO CUPS" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6)) * 0.6} taraf="sag" genislik={860} />
      <BaslikBlok t={t} bas={0.3} satirlar={["READ PER CUP"]} x={1140} y={210} boyut={104} />
      <Liste t={t} x={1145} y={340} aralik={116} boyut={38} genislik={740} ogeler={[
        { bas: K(0, "saltier"), metin: "Others can be much saltier", renk: RENK.mercan },
        { bas: K(1, "read the sodium"), metin: "Check sodium per cup" },
        { bas: K(2, "Unsalted"), metin: "Unsalted: season it yourself" },
      ]} />
      <VurguRozet t={t} bas={K(1, "two cups")} vurgu="× 2" not="a big mug may hold two cups" x={1560} y={690} genislik={460} renk={RENK.mercan}
        bitis={K(2, "Unsalted") + 2.2} />
    </>
  );
};

export default S40;
