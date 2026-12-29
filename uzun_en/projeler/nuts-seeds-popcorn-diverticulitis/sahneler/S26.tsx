// Sahne 26 — karışık yumak: düzeltme kusursuz değil; zarar görünmedi.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(0, "differences")} capa={[360, 360]} konum={[300, 140]} metin="OTHER DIFFERENCES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "popcorn")} capa={[1520, 580]} konum={[1640, 860]} metin="POPCORN" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "never perfectly")} bitis={c[1].bas - 0.2} satirlar={["NEVER", "PERFECT"]} x={1860} y={200} boyut={88} hiza="sag" />
      <BaslikBlok t={t} bas={K(1, "does not show")} bitis={c[2].bas - 0.2} satirlar={["NOT PROOF OF", "PROTECTION"]} x={1860} y={200} boyut={76} hiza="sag"
        renkler={[RENK.lacivert, RENK.mercan]} />
      <BaslikBlok t={t} bas={K(2, "did not appear")} satirlar={["NO APPARENT", "HARM"]} x={1860} y={200} boyut={80} hiza="sag" />
    </>
  );
};

export default S26;
