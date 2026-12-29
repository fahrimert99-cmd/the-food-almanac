// Sahne 25 — üç olası mekanizma: kalsiyum yağ bağlar, yoğun protein yapısı, süt yağı türleri.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// bağırsak içindeki damlacık + kristal çiftleri (görsel koordinatı)
const CIFTLER: [number, number][] = [[665, 500], [890, 515], [800, 590]];

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBag = K(0, "binds");
  const son = K(1, "The dense") - 0.15;
  const [sI, aI] = pop(t, 0.1, 0.5);
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 40, 1780])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {CIFTLER.map(([x, y], i) => {
            const [sc, al] = pop(t, tBag + i * 0.18, 0.5);
            return <circle key={i} cx={x} cy={y} r={48 * sc} fill="none" stroke={RENK.altin} strokeWidth={6} strokeDasharray="14 9" opacity={al} />;
          })}
        </svg>
        <Etiket t={t} bas={K(0, "calcium")} bitis={son} capa={[1400, 690]} konum={[1630, 390]} metin="CALCIUM IN CHEESE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "some fat")} bitis={son} capa={[665, 500]} konum={[250, 430]} metin="SOME FAT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "dense protein")} capa={[1360, 700]} konum={[1640, 400]} metin="DENSE PROTEIN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "kinds of fat")} capa={[1420, 770]} konum={[1610, 900]} metin="DAIRY FAT TYPES" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 90, top: 80, transform: `scale(${sI})`, opacity: aI, transformOrigin: "0 50%" }}>
        <Hap metin="ONE IDEA" renk={RENK.altin} />
      </div>
      <Baslik t={t} bas={K(0, "a little less")} bitis={son} metin="A LITTLE LESS ABSORBED" x={960} y={130} boyut={72} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(1, "slow digestion")} bitis={K(2, "The particular") - 0.1} metin="MAY SLOW DIGESTION" x={960} y={130} boyut={72} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(2, "another thing")} metin="STILL TO BE STUDIED" x={960} y={130} boyut={72} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(2, "want to study")} metin="researchers want to look closer" x={960} y={895} boyut={32} hiza="orta" />
    </>
  );
};

export default S25;
