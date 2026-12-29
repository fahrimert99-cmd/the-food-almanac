// Sahne 28 — 2015 kılavuzu: kitap kapağında sonuç, sağ üstte rozet.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1810])}>
        <Etiket t={t} bas={K(0, "nuts")} capa={[1390, 660]} konum={[1700, 900]} metin="NUTS" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "advised against")} bitis={c[1].bas - 0.2} satirlar={["ADVISED AGAINST", "ROUTINE AVOIDANCE"]}
        x={720} y={340} boyut={60} hiza="orta" />
      <BaslikBlok t={t} bas={K(1, "old ban")} satirlar={["OLD BAN:", "WEAK SUPPORT"]} x={720} y={340} boyut={72} hiza="orta"
        renkler={[RENK.lacivert, RENK.mercan]} />
      <VurguRozet t={t} bas={K(0, "2015")} bitis={c[1].bas - 0.2} vurgu="2015" not="gastroenterology guideline" x={1610} y={140} genislik={400} />
      <VurguRozet t={t} bas={K(1, "very low")} vurgu="VERY LOW" not="quality of evidence" x={1610} y={140} genislik={420} boyut={86} renk={RENK.mercan} />
    </>
  );
};

export default S28;
