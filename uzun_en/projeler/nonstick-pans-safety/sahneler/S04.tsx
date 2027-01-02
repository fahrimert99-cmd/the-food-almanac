// Sahne 4 — kanal tanıtımı, karıştırılan iki ad.
import React from "react";
import { Baslik, Ikon, Kamera, MARKA, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tAd = K(1, "two names");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [40, 25, 1840], [130, 80, 1680])}>
        {/* sağ şişenin arkasındaki anlamsız sap */}
        <div style={{ position: "absolute", left: 1370, top: 236, width: 74, height: 108, borderRadius: 24, background: "rgb(247,247,237)" }} />
        <Ikon t={t} bas={tAd} ad="soru" x={1145} y={520} boyut={88} zemin={RENK.altin} />
        <Ikon t={t} bas={tAd + 0.3} ad="soru" x={1320} y={490} boyut={88} zemin={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={c[0].bas} bitis={c[1].bas - 0.15} metin={MARKA.filigran} x={960} y={190} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tAd} metin="TWO NAMES, OFTEN MIXED UP" x={960} y={150} boyut={80} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(1, "very different chemicals")} metin="very different chemicals" x={960} y={870} hiza="orta" genislik={900} boyut={48} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

// marka adı ortada büyük yazıldığı için filigran gizli
export const ayar = { filigran: false };

export default S04;
