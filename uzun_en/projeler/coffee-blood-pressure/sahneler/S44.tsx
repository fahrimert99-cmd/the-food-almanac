// Sahne 44 — kendi tepkini ölç: kahveden önce ve yaklaşık 1 saat sonra
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const yama = (x: number, y: number, w: number, h: number) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h,
    background: "radial-gradient(closest-side, #F1ECDD 0%, #F1ECDD 65%, rgba(241,236,221,0) 100%)" }} />
);

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tBefore = K(1, "before your coffee"), tAfter = K(1, "about an hour after");
  const [sc, al] = pop(t, K(3, "isn't a scientific test"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1780])}>
        {yama(205, 590, 110, 55)}
        {yama(505, 505, 120, 55)}
        <Etiket t={t} bas={K(1, "coffee")} bitis={K(2, "Repeat")} capa={[680, 300]} konum={[330, 190]} metin="COFFEE" renk={RENK.altin} />
        <Etiket t={t} bas={tAfter} bitis={K(2, "Repeat")} capa={[960, 480]} konum={[960, 190]} metin="ARM CUFF" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "notes")} capa={[520, 740]} konum={[340, 900]} metin="YOUR NOTES" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={880} />
      <BaslikBlok t={t} bas={K(0, "try this") - 0.1} satirlar={b.satirlar} x={1520} y={200} boyut={96} hiza="orta" />
      <Liste t={t} x={1215} y={420} aralik={104} boyut={36} genislik={660} ogeler={[
        { bas: tBefore, metin: "Measure before coffee" },
        { bas: tAfter, metin: "Again about 1 hour after" },
        { bas: K(2, "Repeat"), metin: "Repeat on a few days", renk: RENK.koyuYesil },
        { bas: K(2, "show your notes"), metin: "Show your doctor", renk: RENK.koyuYesil },
      ]} />
      <div style={{ position: "absolute", left: 1520, top: 880, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="NOT A SCIENTIFIC TEST" renk={RENK.mercan} boyut={28} />
      </div>
    </>
  );
};

export default S44;
