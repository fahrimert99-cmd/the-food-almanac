// Sahne 53 — DÖRT: sigara, alkol ve düşmeye karşı güvenli ev.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sn, an] = pop(t, 0.05, 0.5);
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={K(2, "night lights")} capa={[520, 405]} konum={[330, 200]} metin="NIGHT LIGHTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "grab bars")} capa={[840, 600]} konum={[1150, 650]} metin="GRAB BARS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "no loose")} capa={[530, 850]} konum={[1220, 850]} metin="NO LOOSE RUGS" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 1480, top: 110, transform: `translateX(-50%) scale(${sn})`, opacity: an }}>
        <Hap metin="STEP FOUR" renk={RENK.altin} />
      </div>
      <Liste t={t} x={1260} y={190} aralik={90} boyut={40} genislik={600} isaret="nokta" ogeler={[
        { bas: K(1, "smoke"), metin: "Don't smoke", renk: RENK.mercan },
        { bas: K(1, "limit"), metin: "Limit alcohol", renk: RENK.altin },
      ]} />
      <Baslik t={t} bas={K(2, "make your home")} metin="FALL-SAFE" x={1480} y={430} boyut={108} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "safer")} metin="HOME" x={1480} y={550} boyut={108} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S53;
