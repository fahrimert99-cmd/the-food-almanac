// Sahne 5 — kolajen bir yapı proteinidir: deri, tendon, kemik, kıkırdak.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={K(0, "Collagen")} capa={[300, 790]} konum={[170, 420]} metin="COLLAGEN" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "smooth cartilage")} capa={[545, 440]} konum={[900, 300]} metin="CARTILAGE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "your knees")} capa={[580, 720]} konum={[900, 560]} metin="YOUR KNEE" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "protein")} satirlar={s.meta.baslik!.satirlar} x={1150} y={180} boyut={104} />
      <Liste t={t} x={1155} y={440} aralik={108} boyut={44} isaret="nokta" genislik={600} ogeler={[
        { bas: K(1, "skin"), metin: "SKIN" },
        { bas: K(1, "tendons"), metin: "TENDONS" },
        { bas: K(1, "bones"), metin: "BONES" },
        { bas: K(1, "cartilage"), metin: "SMOOTH CARTILAGE", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S05;
