// Sahne 6 — kasta hızlı enerji: sandalyeden kalkmak, merdiven, ağır torba.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [30, 16, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "getting up")} capa={[500, 500]} konum={[780, 190]} metin="GETTING UP" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "climbing")} capa={[920, 850]} konum={[1310, 860]} metin="CLIMBING STAIRS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "lifting")} capa={[860, 540]} konum={[1260, 650]} metin="LIFTING GROCERIES" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "quickly")} satirlar={s.meta.baslik!.satirlar} x={1540} y={260} boyut={130} hiza="orta" />
      <Not t={t} bas={K(0, "short")} metin="for short, hard efforts" x={1540} y={490} hiza="orta" genislik={600} boyut={40} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={0.3} />
    </>
  );
};

export default S06;
