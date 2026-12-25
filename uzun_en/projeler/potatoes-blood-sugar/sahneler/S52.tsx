// Sahne 52 — böbrek hastalığı: patates ve tatlı patates potasyumdan zengin.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Etiket t={t} bas={K(0, "kidney disease")} capa={[230, 640]} konum={[380, 870]} metin="KIDNEY DISEASE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "potatoes")} capa={[960, 640]} konum={[960, 870]} metin="POTATO" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "sweet potatoes")} capa={[1545, 640]} konum={[1545, 870]} metin="SWEET POTATO" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "high in potassium")} metin="HIGH IN POTASSIUM" x={960} y={100} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <AdimAkisi t={t} x={960} y={200} boyut={28} numarali={false} adimlar={[
        { bas: K(1, "doctor"), metin: "ASK DOCTOR OR KIDNEY DIETITIAN", renk: RENK.lacivert },
        { bas: K(1, "limit them"), metin: "LIMIT THEM?", renk: RENK.mercan },
        { bas: K(1, "how to prepare"), metin: "HOW TO PREPARE?", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S52;
