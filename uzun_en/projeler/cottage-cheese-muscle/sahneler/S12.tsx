// Sahne 12 — lösin, gece ölçümü ve körleme.
import React from "react";
import { Baslik, Etiket, Ikon, INTER, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bit1 = c[1].bas - 0.1;
  const [sc, al] = pop(t, K(2, "Neither"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "measured")} capa={[1600, 520]} konum={[1500, 330]} metin="SAMPLE TUBES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "overnight")} capa={[1000, 700]} konum={[1000, 890]} metin="OVERNIGHT" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "which drink")} capa={[296, 515]} konum={[330, 330]} metin="WHICH DRINK?" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={0.15} bitis={bit1} metin="LEUCINE" x={620} y={180} boyut={110} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "building blocks")} bitis={bit1} metin="a building block of protein" x={620} y={260} hiza="orta" genislik={700} />
      <Baslik t={t} bas={K(0, "switch on")} bitis={bit1} metin="HELPS SWITCH ON MUSCLE BUILDING" x={620} y={350} boyut={40} renk={RENK.altin} hiza="orta" />
      <Baslik t={t} bas={K(1, "how fast")} bitis={c[2].bas - 0.1} metin="NEW MUSCLE PROTEIN:" x={620} y={190} boyut={60} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "new muscle")} bitis={c[2].bas - 0.1} metin="HOW FAST?" x={620} y={285} boyut={90} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={K(2, "Neither")} ad="soru" x={960} y={120} zemin={RENK.altin} />
      <div style={{ position: "absolute", left: 960, top: 190, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 18, padding: "14px 36px", textAlign: "center", fontFamily: INTER, fontWeight: 800 }}>
        <div style={{ fontSize: 40, letterSpacing: 3 }}>BLIND TEST</div>
        <div style={{ fontSize: 26, fontWeight: 600 }}>men and researchers</div>
      </div>
    </>
  );
};

export default S12;
