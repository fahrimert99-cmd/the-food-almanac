// Sahne 30 — üst uyluk kemiğinin şekil ölçüleri (ikincil bulgu).
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [60, 20, 1820], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "upper thigh bone")} capa={[400, 420]} konum={[260, 270]} metin="UPPER THIGH BONE" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "creatine")} capa={[1340, 770]} konum={[1700, 870]} metin="CREATINE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "measures")} bitis={c[1].bas - 0.15} metin="SHAPE MEASURES" x={960} y={110} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "held up better")} bitis={c[1].bas - 0.15} metin="HELD UP BETTER" x={960} y={220} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "interesting")} metin="INTERESTING," x={960} y={110} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "not the main goal")} metin="BUT NOT THE MAIN GOAL" x={960} y={220} boyut={84} hiza="orta" renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 760, top: 900, transform: "translate(-50%, -50%)", opacity: eout(ilerle(t, K(0, "strength"), 0.5)) }}>
        <Hap metin="RELATED TO STRENGTH" renk={RENK.yesil} />
      </div>
    </>
  );
};

export default S30;
