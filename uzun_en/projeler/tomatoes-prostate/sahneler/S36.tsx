// Sahne 36 — kanıt yetersiz; ölümlere bakılmadı.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYok = K(1, "None");
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [20, 10, 1870], [60, 35, 1800])}>
        <Etiket t={t} bas={K(0, "lycopene")} capa={[1385, 855]} konum={[1680, 700]} metin="LYCOPENE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "enough evidence")} satirlar={["NOT ENOUGH", "EVIDENCE"]} x={70} y={200} boyut={84} />
      <BaslikBlok t={t} bas={K(0, "prevents")} satirlar={["PREVENTS", "IT OR NOT?"]} x={1850} y={200} boyut={74} hiza="sag"
        bitis={tYok - 0.2} />
      <Ikon t={t} bas={K(0, "or not")} ad="soru" x={1760} y={430} zemin={RENK.altin} bitis={tYok - 0.2} />
      <BaslikBlok t={t} bas={K(1, "died")} satirlar={["DEATHS:", "NOT STUDIED"]} x={1850} y={200} boyut={74} hiza="sag"
        renkler={[RENK.lacivert, RENK.mercan]} />
      <Not t={t} bas={K(1, "died") + 0.3} metin="in those three trials" x={1850} y={360} boyut={34} hiza="sag" />
    </>
  );
};

export default S36;
