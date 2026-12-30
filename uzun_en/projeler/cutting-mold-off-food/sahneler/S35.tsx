// Sahne 35: ekmek ve unlu mamuller atılır (yazılar sağda)
import React from "react";
import { ANTON, BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPinch = K(3, "Pinching");
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 34, 1800])}>
        <Etiket t={t} bas={K(0, "Bread")} capa={[330, 300]} konum={[280, 110]} metin="BREAD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "muffins")} capa={[450, 560]} konum={[330, 990 - 190]} metin="MUFFINS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "cake")} capa={[760, 420]} konum={[940, 190]} metin="CAKE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "throw-out")} satirlar={s.meta.baslik!.satirlar} x={1440} y={260} boyut={130} hiza="orta"
        renkler={[RENK.lacivert, RENK.mercan]} />
      <Not t={t} bas={K(1, "porous")} bitis={tPinch - 0.2} metin="Porous: mold can reach well below what you see" x={1440} y={580}
        boyut={42} hiza="orta" genislik={680} />
      <Liste t={t} x={1110} y={590} boyut={40} isaret="carpi" ogeler={[
        { bas: tPinch, metin: "Pinching off the spot", renk: RENK.mercan },
        { bas: K(3, "toasting"), metin: "Toasting the rest", renk: RENK.mercan },
      ]} />
      <div style={{ position: "absolute", left: 1110, top: 800, opacity: eout(ilerle(t, K(3, "not a rescue"), 0.4)) * sol(t, 1e9),
        fontFamily: ANTON, fontSize: 56, color: RENK.lacivert }}>NOT A RESCUE</div>
    </>
  );
};

export default S35;
