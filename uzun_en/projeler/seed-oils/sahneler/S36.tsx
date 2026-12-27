// Sahne 36 — kızartma çalışmaları yağı tek başına sınamadı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "So they") - 0.3;
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 50, 1780])}>
        {/* görseldeki hafif ton dikişini yumuşat */}
        <div style={{ position: "absolute", left: 990, top: 0, width: 480, height: 1080, mixBlendMode: "multiply",
          background: "linear-gradient(to right, rgb(253,253,252), rgb(255,255,255))" }} />
        <Etiket t={t} bas={K(1, "fried food habit")} capa={[500, 420]} konum={[430, 190]} metin="FRIED FOOD HABIT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "bottle in your pantry")} capa={[915, 450]} konum={[1070, 880]} metin="BOTTLE IN YOUR PANTRY" renk={RENK.yesil} />
      </Kamera>
      <Liste t={t} x={1140} y={320} aralik={120} boyut={40} isaret="carpi" genislik={740} ogeler={[
        { bas: K(0, "did not isolate"), metin: "Oil not isolated", renk: RENK.mercan, bitis: gec },
        { bas: K(0, "results varied"), metin: "Results varied widely", renk: RENK.mercan, bitis: gec },
        { bas: K(0, "deaths"), metin: "Deaths not clearly higher", renk: RENK.mercan, bitis: gec },
      ]} />
      <BaslikBlok t={t} bas={K(1, "fried food habit")} satirlar={[s.meta.baslik!.satirlar[0]]} x={1860} y={350} boyut={96} hiza="sag" />
      <BaslikBlok t={t} bas={K(1, "not about")} satirlar={[s.meta.baslik!.satirlar[1]]} x={1860} y={465} boyut={82} hiza="sag"
        renkler={[RENK.koyuYesil]} />
    </>
  );
};

export default S36;
