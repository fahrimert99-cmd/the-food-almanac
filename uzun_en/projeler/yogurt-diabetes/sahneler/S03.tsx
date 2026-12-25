// Sahne 3 — vaat: ne kadar yenmiş, hangi kap.
import React from "react";
import { Baslik, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKap = K(0, "which cup");
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        {[400, 960, 1520].map((x, i) => (
          <Ikon key={x} t={t} bas={tKap + i * 0.18} ad="soru" x={x} y={660} boyut={120} zemin={RENK.altin} />
        ))}
      </Kamera>
      <Baslik t={t} bas={K(0, "how much")} metin="HOW MUCH?" x={560} y={160} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tKap} metin="WHICH CUP?" x={1340} y={160} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S03;
