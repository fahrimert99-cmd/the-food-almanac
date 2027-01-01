// Sahne 7 — yoğun ve seyrek süngerimsi kemik; osteoporoz.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        <Etiket t={t} bas={K(0, "bones")} capa={[290, 560]} konum={[290, 80]} metin="DENSE BONE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "fragile")} capa={[730, 450]} konum={[790, 80]} metin="THINNER BONE" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(1, "That condition"), 0.5))} genislik={860} />
      <BaslikBlok t={t} bas={K(1, "osteoporosis")} satirlar={["OSTEOPOROSIS"]} x={1860} y={290} boyut={100} hiza="sag" renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(1, "osteoporosis") + 0.4} metin="fragile bones that break more easily" x={1860} y={370} hiza="sag" genislik={640} />
      <Not t={t} bas={K(1, "fall")} metin="A simple fall can break:" x={1860} y={540} hiza="sag" genislik={640} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "hip")} satirlar={["A HIP"]} x={1860} y={670} boyut={92} hiza="sag" renkler={[RENK.mercan]} />
      <BaslikBlok t={t} bas={K(1, "wrist")} satirlar={["OR A WRIST"]} x={1860} y={780} boyut={92} hiza="sag" renkler={[RENK.mercan]} />
    </>
  );
};

export default S07;
