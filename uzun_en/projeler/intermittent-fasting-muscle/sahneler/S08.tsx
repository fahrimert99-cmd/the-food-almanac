// Sahne 8 — kilo verirken kaybın bir kısmı yağsız dokudur, yalnızca yağ değil.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(1, "lose weight"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        {/* mezuradaki bozuk rakamlar: mezura tümüyle kâğıtla örtülür */}
        <div style={{ position: "absolute", left: 270, top: 750, width: 480, height: 280,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #F5F4EC 0%, #F5F4EC 80%, rgba(245,244,236,0) 100%)" }} />
        <Etiket t={t} bas={K(1, "lean tissue")} capa={[560, 610]} konum={[260, 760]} metin="LEAN TISSUE" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(1, "fat.") - 0.15} capa={[1370, 590]} konum={[1660, 740]} metin="FAT" renk={RENK.altin} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "why")} metin="WHY" x={70} y={180} boyut={110} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "muscle")} metin="MUSCLE?" x={70} y={300} boyut={110} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 70, top: 390, transform: `scale(${s1})`, transformOrigin: "0 50%", opacity: a1 }}>
        <Hap metin="WEIGHT LOSS" renk={RENK.altin} boyut={28} />
      </div>
      <Baslik t={t} bas={K(1, "not only")} metin="NOT ONLY" x={1860} y={400} boyut={92} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "fat.")} metin="FAT" x={1860} y={505} boyut={92} hiza="sag" renk={RENK.mercan} />
    </>
  );
};

export default S08;
