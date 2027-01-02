// Sahne 35 — seramik daha çabuk bozulur; aşınmış kaplama üzerine az araştırma.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, eout, ilerle } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDegis = K(1, "replace"), tAz = K(2, "little research");
  const aKart = eout(ilerle(t, tAz, 0.5));
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
        <Etiket t={t} bas={K(0, "degraded")} capa={[900, 520]} konum={[360, 250]} metin="DEGRADES MORE EASILY" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={tDegis} metin="REPLACE" x={60} y={500} boyut={80} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "sooner") - 0.2} metin="SOONER" x={60} y={594} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1500, top: 555, width: 390, height: 345, opacity: aKart, borderRadius: 26,
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }} />
      <Baslik t={t} bas={tAz} metin="LITTLE RESEARCH" x={1695} y={615} boyut={52} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(2, "health effects")} metin="on health effects of worn ceramic coatings" x={1695} y={665} hiza="orta" genislik={340} boyut={30} />
      <Ikon t={t} bas={K(2, "proven healthier") - 0.2} ad="soru" x={1695} y={790} boyut={70} zemin={RENK.altin} />
      <Not t={t} bas={K(2, "proven healthier")} metin="Not proven healthier" x={1695} y={840} hiza="orta" genislik={370} boyut={32} agirlik={800} />
    </>
  );
};

export default S35;
