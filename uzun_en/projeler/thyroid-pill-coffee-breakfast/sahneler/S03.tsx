// Sahne 3 — kahvaltı sofrası; sağda zamanlama planının dört başlığı.
import React from "react";
import { Baslik, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [70, 20, 1850], [90, 45, 1790])} />
      <Baslik t={t} bas={K(0, "simple")} metin="TIMING PLAN" x={1860} y={245} boyut={82} hiza="sag" renk={RENK.koyuYesil} />
      <Liste t={t} x={1500} y={340} aralik={92} boyut={36} genislik={390} isaret="onay" ogeler={[
        { bas: K(0, "coffee"), metin: "COFFEE", renk: RENK.altin },
        { bas: K(0, "breakfast"), metin: "BREAKFAST", renk: RENK.yesil },
        { bas: K(0, "calcium"), metin: "CALCIUM", renk: RENK.lacivert },
        { bas: K(0, "iron"), metin: "IRON", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S03;
