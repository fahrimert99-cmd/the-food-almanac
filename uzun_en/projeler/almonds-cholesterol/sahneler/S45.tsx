// Sahne 45 — FDA iddiasının dikkatli dili. Görsel solda, metin sağ boşlukta.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 30, 1870], [0, 45, 1800])}>
        <Etiket t={t} bas={K(1, "most nuts")} capa={[640, 780]} konum={[900, 900]} metin="MOST NUTS" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={K(0, "carefully worded")} metin={b.not!.toUpperCase()} x={1180} y={130} boyut={30} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "suggests")} satirlar={[b.satirlar[0]]} x={1176} y={250} boyut={104} />
      <BaslikBlok t={t} bas={K(1, "but does not prove")} satirlar={[b.satirlar[1]]} x={1176} y={370} boyut={104} renkler={[RENK.mercan]} />
      <Liste t={t} x={1180} y={510} aralik={108} boyut={34} isaret="onay" genislik={690} ogeler={[
        { bas: K(1, "this amount"), metin: "This amount of most nuts" },
        { bas: K(1, "diet low"), metin: "Diet low in saturated fat and cholesterol" },
        { bas: K(1, "may reduce"), metin: "May reduce heart disease risk", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S45;
