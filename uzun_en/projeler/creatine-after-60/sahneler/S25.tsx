// Sahne 25 — özet: egzersize yardımcı, yerine geçmez.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// dambıl yüzlerindeki anlamsız harfleri metal rengiyle örten yama
const Yama: React.FC<{ x: number; y: number; rx: number; ry: number }> = ({ x, y, rx, ry }) => (
  <div style={{ position: "absolute", left: x - rx, top: y - ry, width: rx * 2, height: ry * 2,
    background: "radial-gradient(ellipse 50% 50% at 50% 50%, #A3A69B 0%, #A3A69B 72%, rgba(163,166,155,0) 100%)" }} />
);

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 30, 1880], [30, 80, 1780])}>
        <Yama x={748} y={870} rx={23} ry={33} />
        <Yama x={899} y={836} rx={22} ry={35} />
        <Etiket t={t} bas={K(1, "Creatine")} capa={[1000, 660]} konum={[1010, 420]} metin="CREATINE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "exercise")} capa={[380, 680]} konum={[300, 330]} metin="EXERCISE" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "simplest summary")} metin="THE SIMPLEST SUMMARY" x={1520} y={220} boyut={32} hiza="orta"
        renk={RENK.altin} font="inter" aralik={5} />
      <Baslik t={t} bas={K(1, "helper")} metin="A HELPER," x={1520} y={350} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "not a replacement")} metin="NOT A SHORTCUT" x={1520} y={490} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Liste t={t} x={1250} y={630} aralik={100} boyut={38} genislik={640} isaret="onay" ogeler={[
        { bas: K(1, "for exercise"), metin: "HELPS EXERCISE" },
      ]} />
      <Liste t={t} x={1250} y={730} boyut={38} genislik={640} isaret="carpi" ogeler={[
        { bas: K(1, "replacement"), metin: "DOESN'T REPLACE IT", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S25;
