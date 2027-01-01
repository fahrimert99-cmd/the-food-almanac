// Sahne 27 — yalnızca kafeinli içecekler ve süt; asit türü fark etmedi
import React from "react";
import { BaslikBlok, Baslik, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTip = K(1, "The type");
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1760])}>
        <Etiket t={t} bas={K(0, "caffeinated")} capa={[260, 830]} konum={[180, 460]} metin="CAFFEINE" renk={RENK.mercan} boyut={30} />
        <Etiket t={t} bas={K(0, "drinks")} capa={[640, 300]} konum={[930, 220]} metin="CAFFEINE" renk={RENK.mercan} boyut={30} />
      </Kamera>
      <Not t={t} bas={K(0, "raised")} bitis={tTip - 0.4} metin="RAISED CALCIUM LOSS" x={1180} y={250} boyut={38} agirlik={800} renk={RENK.mercan} />
      <Liste t={t} x={1180} y={340} genislik={660} boyut={40} isaret="onay" aralik={100}
        ogeler={[
          { bas: K(0, "caffeinated"), metin: "Caffeinated drinks", renk: RENK.mercan, bitis: tTip - 0.4 },
          { bas: K(0, "milk"), metin: "Milk", renk: RENK.mercan, bitis: tTip - 0.4 },
        ]} />
      <BaslikBlok t={t} bas={tTip} satirlar={["CAFFEINE,"]} x={1180} y={330} boyut={104} />
      <Baslik t={t} bas={K(1, "acid")} metin="NOT THE ACID" x={1180} y={448} boyut={104} renk={RENK.koyuYesil} />
      <Liste t={t} x={1180} y={570} genislik={660} boyut={36} isaret="carpi"
        ogeler={[{ bas: K(1, "no difference"), metin: "Acid type: no difference", renk: RENK.lacivert }]} />
      <Not t={t} bas={K(1, "short term")} metin="in the short term" x={1250} y={640} boyut={32} />
    </>
  );
};

export default S27;
