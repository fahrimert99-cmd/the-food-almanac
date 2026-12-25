// Sahne 51 — güvenlik notu: insülin ya da düşük şeker yapabilen ilaç kullananlar önce sorsun.
import React from "react";
import { BaslikBlok, Ikon, Kamera, Liste, Not, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

// radyal yama: görseldeki sahte yazıları örter
const Yama: React.FC<{ x: number; y: number; w: number; h: number; renk: string }> = ({ x, y, w, h, renk }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h,
    background: `radial-gradient(ellipse closest-side, ${renk} 65%, transparent 100%)` }} />
);

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik ?? { satirlar: ["ASK FIRST"], not: "" };
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])}>
        <Yama x={595} y={503} w={74} h={40} renk="#A98466" />
        <Yama x={930} y={388} w={92} h={30} renk="#D6D3C6" />
        {/* masanın sert kesilen sağ kenarı kâğıda yumuşakça geçer */}
        <div style={{ position: "absolute", left: 1050, top: 0, width: 870, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 125px, ${kagit(1)} 100%)` }} />
      </Kamera>
      <Ikon t={t} bas={K(0, "safety")} ad="uyari" x={1270} y={210} boyut={100} zemin={RENK.altin} />
      <BaslikBlok t={t} bas={K(0, "safety") + 0.15} satirlar={b.satirlar} x={1345} y={210} boyut={100} />
      <Not t={t} bas={K(1, "insulin")} metin={b.not ?? ""} x={1220} y={292} boyut={34} />
      <Liste t={t} x={1220} y={420} aralik={128} boyut={34} genislik={660} isaret="nokta" ogeler={[
        { bas: K(1, "insulin"), metin: "INSULIN", renk: RENK.mercan },
        { bas: K(1, "low blood sugar"), metin: "MEDICINE THAT CAN CAUSE LOW BLOOD SUGAR", renk: RENK.mercan },
        { bas: K(1, "talk with"), metin: "TALK WITH YOUR CARE TEAM", renk: RENK.yesil },
        { bas: K(1, "before changing"), metin: "BEFORE CHANGING CARBS", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S51;
