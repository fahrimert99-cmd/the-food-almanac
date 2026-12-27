// Sahne 54 — güvenlik notu: böbrek ve ilaçlar.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const Kutu: React.FC<{ a: number; renk: string }> = ({ a, renk }) => (
  <div style={{ position: "absolute", left: 1180, top: 490, width: 660, height: 320, opacity: a, background: "#FCF8EC",
    border: `4px solid ${renk}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }} />
);

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bitis = c[2].bas - 0.15;
  const a1 = eout(ilerle(t, K(1, "kidney") - 0.15, 0.5)) * sol(t, bitis);
  const a2 = eout(ilerle(t, K(2, "never stop") - 0.1, 0.5));
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 10, 1880], [40, 40, 1790])}>
        <Etiket t={t} bas={K(1, "beans or protein")} bitis={bitis} capa={[1090, 790]} konum={[1330, 900]} metin="BEANS / PROTEIN" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "medicine")} capa={[300, 420]} konum={[320, 160]} metin="YOUR MEDICINE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "safety")} satirlar={s.meta.baslik!.satirlar} x={1510} y={240} boyut={130} hiza="orta" />
      <Kutu a={a1} renk={RENK.altin} />
      <Ikon t={t} bas={K(1, "kidney")} bitis={bitis} ad="uyari" x={1510} y={490} zemin={RENK.altin} />
      <Not t={t} bas={K(1, "kidney")} bitis={bitis} metin="Kidney disease?" x={1510} y={575} hiza="orta" genislik={600} boyut={50} agirlik={800} />
      <Not t={t} bas={K(1, "check before")} bitis={bitis} metin="Check before adding lots of beans or protein" x={1510} y={665} hiza="orta" genislik={560} boyut={36} />
      <Kutu a={a2} renk={RENK.mercan} />
      <Ikon t={t} bas={K(2, "never stop")} ad="uyari" x={1510} y={490} zemin={RENK.mercan} />
      <Not t={t} bas={K(2, "cholesterol")} metin="Cholesterol or blood pressure medicine" x={1510} y={575} hiza="orta" genislik={600} boyut={36} agirlik={800} />
      <Not t={t} bas={K(2, "because")} metin="Don't stop it because your diet improved" x={1510} y={690} hiza="orta" genislik={560} boyut={34} />
    </>
  );
};

export default S54;
