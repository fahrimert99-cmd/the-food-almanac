// Sahne 14 — aynı tepsi: bir gün 18.00, başka gün 21.00; yemek ve porsiyon aynı.
import React from "react";
import { AdimAkisi, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, eout, ilerle } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAyni = K(1, "stayed the same");
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1810])}>
        <Etiket t={t} bas={K(0, "white rice")} capa={[560, 500]} konum={[220, 330]} metin="WHITE RICE" renk={RENK.koyuYesil} />
      </Kamera>
      <AdimAkisi t={t} x={1110} y={150} boyut={32} numarali={false} adimlar={[
        { bas: K(0, "six"), metin: "ONE DAY: 6 PM", renk: RENK.yesil },
        { bas: K(0, "nine"), metin: "ANOTHER DAY: 9 PM", renk: RENK.mercan },
      ]} />
      <div style={{ opacity: eout(ilerle(t, tAyni, 0.4)) }}>
        <Hap metin="SAME FOOD" renk={RENK.lacivert} style={{ position: "absolute", left: 1500, top: 300 }} />
        <Hap metin="SAME PORTIONS" renk={RENK.lacivert} style={{ position: "absolute", left: 1500, top: 380 }} />
      </div>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
    </>
  );
};

export default S14;
