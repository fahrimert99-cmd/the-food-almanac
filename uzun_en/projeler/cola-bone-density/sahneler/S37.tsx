// Sahne 37 — karışık sonuçlar: kola tek başına değil; doz basamağı yok; kemik yoğunluğu ile bağ yok.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [60, 30, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "not cola alone")} capa={[640, 300]} konum={[990, 250]} metin="NOT COLA ALONE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "soft drinks") - 0.2} satirlar={s.meta.baslik!.satirlar} x={1560} y={250} boyut={112} hiza="orta" />
      <Liste t={t} x={1260} y={490} aralik={130} boyut={36} genislik={620} isaret="carpi" ogeler={[
        { bas: K(1, "no steady"), metin: "No steady step-by-step rise", renk: RENK.altin },
        { bas: K(1, "no link"), metin: "No link with bone density", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S37;
