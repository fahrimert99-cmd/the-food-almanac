// Sahne 41 — diğer kısa insan çalışmaları ve sınırları.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAma = K(1, "But");
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(1, "daily drinking")} capa={[1390, 330]} konum={[1690, 250]} metin="DAILY JUICE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "short human studies")} bitis={tAma - 0.15} metin="SHORT HUMAN STUDIES" x={90} y={150} boyut={66} renk={RENK.lacivert} />
      <Liste t={t} x={90} y={215} aralik={84} boyut={36} isaret="onay" genislik={900} ogeler={[
        { bas: K(0, "anti-inflammatory"), bitis: tAma - 0.15, metin: "ANTI-INFLAMMATORY DRUG" },
        { bas: K(0, "simvastatin"), bitis: tAma - 0.15, metin: "SIMVASTATIN (CHOLESTEROL)" },
      ]} />
      <Baslik t={t} bas={K(0, "reassuring")} bitis={tAma - 0.15} metin="REASSURING" x={90} y={440} boyut={62} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "can't cover")} metin="NOT COVERED" x={90} y={150} boyut={84} renk={RENK.mercan} />
      <Liste t={t} x={90} y={225} aralik={90} boyut={38} isaret="carpi" genislik={900} ogeler={[
        { bas: K(1, "every medicine"), metin: "EVERY MEDICINE", renk: RENK.mercan },
        { bas: K(1, "months"), metin: "MONTHS OF DAILY DRINKING", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S41;
