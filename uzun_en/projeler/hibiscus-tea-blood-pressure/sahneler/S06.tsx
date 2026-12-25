// Sahne 6 — tat, renk, diğer adları ve sıcak / soğuk servis.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b1 = K(1, "You may") - 0.1, b2 = K(2, "You can") - 0.1;
  const tSicak = K(2, "hot in winter"), tSoguk = K(2, "cold over ice");
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [30, 0, 1860], [100, 20, 1730])}>
        <Etiket t={t} bas={K(2, "ice")} capa={[1150, 640]} konum={[1520, 760]} metin="OVER ICE" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "tart")} bitis={b1} satirlar={["TART"]} x={310} y={360} boyut={150} hiza="orta" />
      <BaslikBlok t={t} bas={K(0, "ruby")} bitis={b1} satirlar={["RUBY RED"]} x={310} y={540} boyut={96} hiza="orta" renkler={[RENK.mercan]} />
      <BaslikBlok t={t} bas={K(1, "sour tea")} bitis={b2} satirlar={["SOUR TEA"]} x={310} y={420} boyut={112} hiza="orta" />
      <Not t={t} bas={K(1, "sweet Mexican")} bitis={b2} metin="sweet Mexican drink" x={1640} y={300} boyut={36} hiza="orta" genislik={500} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "agua de jamaica")} bitis={b2} satirlar={["AGUA DE", "JAMAICA"]} x={1640} y={420} boyut={104}
        hiza="orta" renkler={[RENK.lacivert, RENK.mercan]} />
      <BaslikBlok t={t} bas={tSicak} satirlar={["HOT IN", "WINTER"]} x={310} y={360} boyut={120} hiza="orta"
        renkler={[RENK.lacivert, RENK.mercan]} />
      <BaslikBlok t={t} bas={tSoguk} satirlar={["COLD IN", "SUMMER"]} x={1640} y={360} boyut={120} hiza="orta"
        renkler={[RENK.lacivert, RENK.koyuYesil]} />
    </>
  );
};

export default S06;
