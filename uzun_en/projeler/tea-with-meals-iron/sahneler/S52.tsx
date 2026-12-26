// Sahne 52 — 60 sonrası düşük demir: sadece içeceği değiştirme, nedenini doktora sor.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 34, 1820])}>
        <Etiket t={t} bas={K(1, "doctor")} capa={[262, 600]} konum={[300, 420]} metin="ASK YOUR DOCTOR" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "low iron")} satirlar={["LOW IRON"]} x={90} y={140} boyut={100} />
      <BaslikBlok t={t} bas={K(0, "after 60")} satirlar={["AFTER 60"]} x={90} y={252} boyut={100} renkler={[RENK.koyuYesil]} />
      <Ikon t={t} bas={K(0, "don't")} ad="uyari" x={1050} y={150} zemin={RENK.altin} />
      <Not t={t} bas={K(0, "don't")} metin="Don't just change your drinks" x={1120} y={126} boyut={40} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "why")} satirlar={["WHY IS IT LOW?"]} x={1000} y={270} boyut={100} renkler={[RENK.mercan]} />
    </>
  );
};

export default S52;
