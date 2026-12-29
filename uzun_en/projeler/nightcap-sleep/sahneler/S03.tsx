// Sahne 3: "neden" ve hangi ilaçlar; bardak ve ilaç şişeleri.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tNeden = K(0, "why"), tIlac = K(0, "common medicines"), tRisk = K(0, "risky");
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [120, 70, 1700])}>
        <Etiket t={t} bas={K(0, "nightcap")} capa={[640, 440]} konum={[310, 430]} metin="NIGHTCAP" renk={RENK.altin} />
        <Etiket t={t} bas={tIlac} capa={[1330, 640]} konum={[1590, 430]} metin="COMMON MEDICINES" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={tNeden - 0.1} metin="WHY?" x={150} y={180} boyut={150} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tRisk} metin="RISKY MIX" x={1500} y={220} boyut={110} renk={RENK.mercan} hiza="orta" />
      <Ikon t={t} bas={tRisk + 0.1} ad="uyari" x={1180} y={220} boyut={110} zemin={RENK.mercan} />
    </>
  );
};

export default S03;
