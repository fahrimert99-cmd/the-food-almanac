// Sahne 14 — güç de arttı (itme ve bacak presi); fark gerçek ama küçük.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        <Etiket t={t} bas={K(0, "arms")} capa={[360, 365]} konum={[520, 180]} metin="ARMS + CHEST" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(0, "legs")} capa={[830, 750]} konum={[1100, 880]} metin="LEGS" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "improved")} metin="STRONGER," x={1530} y={270} boyut={140} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "but")} metin="BY A LITTLE" x={1530} y={430} boyut={120} renk={RENK.koyuYesil} hiza="orta" />
      <Liste t={t} x={1290} y={590} aralik={100} boyut={38} genislik={580} isaret="onay" ogeler={[
        { bas: K(1, "real"), metin: "Real in the statistics" },
        { bas: K(1, "small"), metin: "But small", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S14;
