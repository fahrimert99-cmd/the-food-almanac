// Sahne 2 — FDA: kanıt sınırlı; etiketteki tuzak (şeker küpleri).
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [100, 56, 1720], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "label")} capa={[1100, 1060 - 220]} konum={[470, 900]} metin="ON THE LABEL?" renk={RENK.mercan} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Food and Drug")} metin="U.S. FOOD AND DRUG ADMINISTRATION" x={1400} y={120} boyut={28} hiza="orta" renk={RENK.altin} font="inter" aralik={2} />
      <Baslik t={t} bas={K(0, "evidence")} metin="EVIDENCE:" x={1400} y={196} boyut={86} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "limited")} metin="LIMITED" x={1400} y={292} boyut={96} hiza="orta" renk={RENK.mercan} />
      <Ikon t={t} bas={K(0, "trip you up")} ad="uyari" x={190} y={896} boyut={110} zemin={RENK.mercan} />
    </>
  );
};

export default S02;
