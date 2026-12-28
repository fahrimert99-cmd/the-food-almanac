// Sahne 13 — sonuçlar: terazi (kivi / erik) ve üç yol.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[1].bas - 0.15, b2 = c[2].bas - 0.15, b3 = c[3].bas - 0.15;
  const [sa, aa] = pop(t, K(3, "Straining"), 0.5);
  const [sb, ab] = pop(t, K(3, "bloating"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(2, "prunes")} bitis={b3} capa={[1420, 700]} konum={[1690, 440]} metin="PRUNES" renk={RENK.altin} />
        <Etiket t={t} bas={K(3, "with kiwi")} capa={[500, 640]} konum={[230, 440]} metin="KIWI" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "All three")} bitis={b1} metin="ALL 3: MORE" x={80} y={115} boyut={88} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "bowel")} bitis={b1} metin="bowel movements" x={84} y={168} boyut={30} />
      <Baslik t={t} bas={K(1, "main goal")} bitis={b2} metin="MAIN GOAL" x={80} y={115} boyut={88} renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "statistically")} bitis={b2} metin="statistically similar" x={84} y={168} boyut={30} />
      <Baslik t={t} bas={K(2, "raw terms")} bitis={b3} metin="RAW NUMBERS" x={80} y={115} boyut={88} renk={RENK.lacivert} />
      <Not t={t} bas={K(2, "psyllium")} bitis={b3} metin="prunes and psyllium ahead" x={84} y={168} boyut={30} />
      <div style={{ position: "absolute", left: 60, top: 100, transform: `scale(${sa})`, transformOrigin: "0% 50%", opacity: aa }}>
        <Hap metin="STRAINING: BETTER · ALL 3" renk={RENK.yesil} boyut={32} />
      </div>
      <div style={{ position: "absolute", right: 60, top: 100, transform: `scale(${sb})`, transformOrigin: "100% 50%", opacity: ab }}>
        <Hap metin="BLOATING: BETTER · KIWI" renk={RENK.yesil} boyut={32} />
      </div>
    </>
  );
};

export default S13;
