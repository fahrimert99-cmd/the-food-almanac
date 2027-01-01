// Sahne 30 — sıradaki bölüm tanıtımı: hızlı yöntem, artan yemek kuralı.
import React from "react";
import { BaslikBlok, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(0, "changes") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1810])} />
      <Not t={t} bas={K(0, "next part")} metin="IN THE NEXT PART" x={1500} y={110} hiza="orta" genislik={700} agirlik={800}
        renk={RENK.altin} boyut={36} />
      <BaslikBlok t={t} bas={K(0, "quick")} satirlar={["QUICK", "AND EASY?"]} x={1500} y={240} boyut={104} hiza="orta" bitis={gec} />
      <Ikon t={t} bas={K(0, "changes")} ad="uyari" x={1500} y={225} boyut={100} zemin={RENK.mercan} />
      <BaslikBlok t={t} bas={K(0, "leftovers")} satirlar={["LEFTOVERS YOU", "DIDN'T COOK"]} x={1500} y={322} boyut={80} hiza="orta" />
    </>
  );
};

export default S30;
