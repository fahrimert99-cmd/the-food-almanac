// Sahne 29 — LDL düzelmedi; sınırlılıklar sağda sırayla.
import React from "react";
import { BaslikBlok, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t63 = K(1, "63"), tFon = K(2, "peanut industry"), tKilo = K(3, "body weight");
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 50, 1780])} />
      <BaslikBlok t={t} bas={K(0, "did not improve")} bitis={t63 - 0.2} satirlar={["LDL:", "NO BETTER"]} x={1500} y={230}
        boyut={110} hiza="orta" />
      <Not t={t} bas={K(0, "comparison spread")} bitis={t63 - 0.2} metin="vs. the comparison spread" x={1500} y={440}
        hiza="orta" genislik={600} />
      <VurguRozet t={t} bas={t63} bitis={tFon - 0.2} vurgu="63" not="people finished · young and healthy" x={1500} y={160}
        genislik={520} boyut={140} />
      <Not t={t} bas={K(1, "little about older")} bitis={tFon - 0.2} metin="Tells us little about older adults" x={1500} y={450}
        hiza="orta" genislik={600} agirlik={800} />
      <BaslikBlok t={t} bas={tFon} bitis={tKilo - 0.2} satirlar={["PEANUT INDUSTRY", "HELPED FUND IT"]} x={1480} y={250}
        boyut={80} hiza="orta" renkler={[RENK.lacivert, RENK.mercan]} />
      <Ikon t={t} bas={K(3, "did not differ")} ad="onay" x={1500} y={190} boyut={130} />
      <BaslikBlok t={t} bas={tKilo} satirlar={["BODY WEIGHT:", "NO DIFFERENCE"]} x={1500} y={330} boyut={90} hiza="orta" />
    </>
  );
};

export default S29;
