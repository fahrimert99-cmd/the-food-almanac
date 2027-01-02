// Sahne 2 — terazi: tek anlık görüntü neden göstermez; hap ayrı konu.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "mushrooms")} capa={[560, 640]} konum={[300, 880]} metin="MUSHROOMS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "a pill")} capa={[1380, 630]} konum={[1660, 880]} metin="A PILL" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "one snapshot")} satirlar={["ONE", "SNAPSHOT"]} x={60} y={130} boyut={88} />
      <BaslikBlok t={t} bas={K(0, "caused it") - 0.4} satirlar={["NOT PROOF", "OF CAUSE"]} x={60} y={350} boyut={56} renkler={[RENK.mercan, RENK.mercan]} />
      <BaslikBlok t={t} bas={K(0, "another story")} satirlar={["ANOTHER", "STORY"]} x={1860} y={170} boyut={88} hiza="sag" />
    </>
  );
};

export default S02;
