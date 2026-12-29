// Sahne 48: et suyu keyfi sürsün, ama adımların yerini tutmasın. Çorba kâsesi kahraman; yanlarda etiketler.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEnj = K(0, "enjoy broth"), tKeep = K(0, "keep enjoying");
  const tWarm = K(1, "warm"), tVeg = K(1, "vegetables"), tBean = K(1, "beans"), tStep = K(2, "stand in");
  const tAdd = K(3, "Adding"), tB = K(3, "beans"), tG = K(3, "greens"), tS = K(3, "canned salmon"), tMeal = K(3, "useful meal");
  const [sc, al] = pop(t, tStep, 0.55);
  const aH = al * sol(t, tAdd - 0.2);
  const [sc2, al2] = pop(t, tS, 0.55);
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 50, 1800])}>
        <Etiket t={t} bas={tWarm} bitis={tVeg - 0.2} capa={[1080, 240]} konum={[1480, 230]} metin="WARM" renk={RENK.mercan} />
        <Etiket t={t} bas={tVeg} bitis={tStep - 0.2} capa={[900, 440]} konum={[420, 330]} metin="VEGETABLES" renk={RENK.yesil} />
        <Etiket t={t} bas={tBean} bitis={tStep - 0.2} capa={[1260, 555]} konum={[1590, 470]} metin="BEANS" renk={RENK.altin} />
        <Etiket t={t} bas={tB} capa={[850, 490]} konum={[380, 400]} metin="BEANS" renk={RENK.altin} />
        <Etiket t={t} bas={tG} capa={[1080, 520]} konum={[1540, 420]} metin="GREENS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={tEnj} bitis={tWarm - 0.2} metin="ENJOY BROTH?" x={330} y={250} boyut={88} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tKeep} bitis={tWarm - 0.2} metin="KEEP IT!" x={1590} y={250} boyut={90} renk={RENK.lacivert} hiza="orta" />
      <div style={{ position: "absolute", left: 960, top: 90, transform: `translateX(-50%) scale(${sc})`, opacity: aH }}>
        <Hap metin="NOT A STAND-IN FOR THE STEPS" renk={RENK.mercan} boyut={40} />
      </div>
      <div style={{ position: "absolute", left: 1600, top: 690, transform: `translate(-50%, 0) scale(${sc2})`, opacity: al2 }}>
        <Hap metin="+ CANNED SALMON" renk={RENK.mercan} boyut={32} />
      </div>
      <Baslik t={t} bas={tMeal} metin="A MORE USEFUL MEAL" x={960} y={140} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
    </AbsoluteFill>
  );
};

export default S48;
