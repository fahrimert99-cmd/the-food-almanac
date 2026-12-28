// Sahne 25 — çarpıcı sonuç, ama tek çalışma: büyük kavanoz (bu deney) ve küçükler (havuz ortalamaları).
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTek = K(1, "one trial");
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [56, 32, 1808])}>
        <Etiket t={t} bas={K(1, "far bigger")} capa={[560, 400]} konum={[230, 300]} metin="THIS TRIAL" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "pooled averages")} capa={[1280, 760]} konum={[1550, 470]} metin="POOLED AVERAGES" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "striking")} bitis={tTek - 0.2} metin="A STRIKING RESULT" x={1850} y={210} boyut={96} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "far bigger")} bitis={tTek - 0.2} metin="FAR BIGGER" x={1850} y={325} boyut={96} hiza="sag" renk={RENK.mercan} />
      <Liste t={t} x={1150} y={180} aralik={110} boyut={46} isaret="nokta" genislik={720}
        ogeler={[
          { bas: tTek, metin: "ONE TRIAL", renk: RENK.altin },
          { bas: K(1, "one kind"), metin: "ONE KIND OF PATIENT", renk: RENK.altin },
        ]} />
    </>
  );
};

export default S25;
