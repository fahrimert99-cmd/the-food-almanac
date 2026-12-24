// Sahne 55 — yer fıstığı: bağlantı var; fıstık ezmesi: net bağlantı yok.
import React from "react";
import { Hap, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tB = K(0, "Large studies"), tP = K(0, "peanuts"), tAz = K(0, "less heart disease"), tE = K(1, "peanut butter"), tYok = K(1, "no clear link"), tHer = K(1, "either for benefit");
  const hap = (bas: number, x: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 290, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin={metin} renk={renk} boyut={30} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])} />
      <Not t={t} bas={tB} metin="Large studies" x={960} y={50} hiza="orta" agirlik={800} boyut={32} />
      {hap(tP, 200, "PEANUTS", RENK.yesil)}
      {hap(tE, 1720, "PEANUT BUTTER", RENK.altin)}
      <Not t={t} bas={tAz} metin="Linked with less heart disease" x={200} y={350} hiza="orta" genislik={300} agirlik={800} renk={RENK.koyuYesil} />
      <Not t={t} bas={tYok} metin="No clear link found" x={1720} y={350} hiza="orta" genislik={380} agirlik={800} renk={RENK.lacivert} />
      <Not t={t} bas={tHer} metin="Neither benefit nor harm" x={1720} y={440} hiza="orta" genislik={380} />
      <Ikon t={t} bas={tAz + 0.2} ad="onay" x={200} y={600} />
      <Ikon t={t} bas={tYok + 0.2} ad="soru" x={1720} y={600} zemin={RENK.altin} />
    </>
  );
};

export default S55;
