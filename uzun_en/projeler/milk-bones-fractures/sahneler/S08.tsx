import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Parcaciklar, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

// Kalsiyum bankası: eksik olunca iskeletten çekilir
const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [40, 30, 1820], [0, 0, 1920])}>
        {/* süt bardağının yanındaki karalama izi örtülür */}
        <div style={{ position: "absolute", left: 990, top: 700, width: 130, height: 100,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 60%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(0, "bones")} capa={[480, 815]} konum={[190, 930]} metin="BONES" renk={RENK.altin} />
        <Parcaciklar t={t} bas={K(1, "takes")} kaynak={[500, 780]} hedef={[640, 180]} adet={32} aralik={0.11} kavis={-80} boyut={9}
          renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "calcium")} satirlar={s.meta.baslik?.satirlar ?? ["THE CALCIUM", "BANK"]} x={1460} y={210}
        boyut={120} hiza="orta" />
      <Liste t={t} x={1110} y={530} aralik={112} boyut={40} isaret="nokta" ogeler={[
        { bas: K(1, "not supply"), metin: "FOOD FALLS SHORT", renk: RENK.altin },
        { bas: K(1, "takes"), metin: "CALCIUM LEAVES BONE", renk: RENK.mercan },
        { bas: K(1, "weaker"), metin: "BONES GROW WEAKER", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S08;
