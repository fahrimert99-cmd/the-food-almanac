// Sahne 43 — tai chi: figürün çevresinde etiketler.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 45, 1760])}>
        <Etiket t={t} bas={K(0, "Tai")} capa={[870, 440]} konum={[380, 280]} metin="TAI CHI" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "slow")} capa={[1290, 570]} konum={[1550, 340]} metin="SLOW, CONTROLLED" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "balance")} capa={[1170, 900]} konum={[1540, 780]} metin="BUILDS BALANCE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "senior")} capa={[880, 730]} konum={[380, 760]} metin="SENIOR CENTERS" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "beginner")} capa={[760, 900]} konum={[380, 880]} metin="BEGINNER CLASSES" renk={RENK.lacivert} />
      </Kamera>
      {/* yaprakların üstünde okunsun diye kâğıt zemin */}
      <div style={{ position: "absolute", left: 750, top: 44, width: 420, height: 122, borderRadius: 28, background: kagit(0.95),
        opacity: eout(ilerle(t, K(0, "recommended"), 0.4)) }} />
      <Baslik t={t} bas={K(0, "recommended")} metin="ON THE LIST" x={960} y={105} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S43;
