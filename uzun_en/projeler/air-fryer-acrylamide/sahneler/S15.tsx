// Sahne 15 — kızartma ve kalp: meta başlığı, +%28 rozeti, "ilişki, kanıt değil".
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "fried food")} capa={[920, 520]} konum={[1060, 280]} metin="FRIED FOOD" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "heart and")} capa={[470, 640]} konum={[170, 330]} metin="HEART" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "2021 analysis")} />}
      <Baslik t={t} bas={K(1, "journal Heart")} metin={b?.satirlar[0] ?? ""} x={1540} y={200} boyut={90} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "journal Heart") + 0.2} metin={b?.satirlar[1] ?? ""} x={1540} y={305} boyut={90} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "28 percent")} vurgu={b?.vurgu ?? ""} not="higher risk of major heart and circulation events" x={1540} y={390}
        genislik={520} boyut={150} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "compared")} metin="highest vs. lowest fried food intake" x={1540} y={700} hiza="orta" genislik={640} boyut={30} />
      <Baslik t={t} bas={K(1, "the lowest")} metin={(b?.not ?? "").toUpperCase()} x={1540} y={810} boyut={52} hiza="orta" renk={RENK.altin} />
    </>
  );
};

export default S15;
