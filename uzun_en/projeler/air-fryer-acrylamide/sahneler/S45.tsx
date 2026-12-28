// Sahne 45 — çalışmanın sınırları; balığı bırakma, fazla pişirme.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCmp = K(0, "compare"), tHealth = K(0, "measure anyone's"), tGive = K(1, "give up"), tOver = K(2, "not to overcook");
  const bit = s.cumleler[1].bas - 0.1;
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [60, 30, 1820], [0, 0, 1920])}>
        {/* cihaz ekranındaki sahte yazılar koyu yamayla örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="1204,413 1224,400 1312,423 1297,437" fill="#2b2b2d" stroke="#2b2b2d" strokeWidth={5} strokeLinejoin="round" />
        </svg>
        <Etiket t={t} bas={0.2} capa={[560, 660]} konum={[200, 500]} metin="FISH" renk={RENK.altin} />
      </Kamera>
      <Liste t={t} x={110} y={160} isaret="carpi" boyut={42} aralik={96} genislik={900} ogeler={[
        { bas: tCmp, metin: "No deep-frying comparison", renk: RENK.mercan, bitis: bit },
        { bas: tHealth, metin: "No health measurements", renk: RENK.mercan, bitis: bit },
      ]} />
      <Ikon t={t} bas={tGive} ad="onay" x={150} y={200} boyut={88} />
      <Baslik t={t} bas={tGive} metin="KEEP EATING FISH" x={220} y={200} boyut={84} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={tOver} ad="uyari" x={150} y={340} boyut={88} zemin={RENK.mercan} />
      <Baslik t={t} bas={tOver} metin="DON'T OVERCOOK IT" x={220} y={340} boyut={84} renk={RENK.lacivert} />
    </>
  );
};

export default S45;
