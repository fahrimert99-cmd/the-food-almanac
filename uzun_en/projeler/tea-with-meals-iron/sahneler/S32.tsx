// Sahne 32 — mide asidi, asit azaltan ilaçlar; kendi başına bırakma.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b1 = s.cumleler[1].bas - 0.2, b2 = s.cumleler[2].bas - 0.2;
  const X = 1400;
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])}>
        <Etiket t={t} bas={K(1, "proton pump")} bitis={b2} capa={[540, 500]} konum={[245, 380]} metin="PPI MEDICINE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "omeprazole")} bitis={b2} capa={[570, 650]} konum={[230, 620]} metin="OMEPRAZOLE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Stomach acid")} bitis={b1} metin="STOMACH ACID" x={X} y={190} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "absorbing")} bitis={b1} metin="HELPS ABSORB" x={X} y={292} boyut={60} hiza="orta" renk={RENK.altin} />
      <Baslik t={t} bas={K(0, "non-heme")} bitis={b1} metin="NON-HEME IRON" x={X} y={380} boyut={80} hiza="orta" renk={RENK.koyuYesil} />

      <Baslik t={t} bas={K(1, "acid-reducing")} bitis={b2} metin="ACID-REDUCING" x={X} y={180} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "medicines")} bitis={b2} metin="MEDICINES" x={X} y={280} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "might lower")} bitis={b2} metin="MIGHT LOWER INTAKE" x={X} y={384} boyut={64} hiza="orta" renk={RENK.mercan} />

      <Ikon t={t} bas={K(2, "Don't stop")} ad="uyari" x={X} y={120} boyut={110} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(2, "Don't stop")} metin="DON'T STOP ONE" x={X} y={250} boyut={88} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(2, "on your own")} metin="ON YOUR OWN" x={X} y={348} boyut={88} hiza="orta" renk={RENK.mercan} />
      <Not t={t} bas={K(3, "Ask")} metin="ASK YOUR DOCTOR" x={220} y={400} hiza="orta" boyut={52} agirlik={800} renk={RENK.koyuYesil} genislik={420} />
    </>
  );
};

export default S32;
