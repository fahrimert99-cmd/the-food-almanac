// Sahne 8 — beş fasulye türü: kâseler sırayla etiketlenir, sonra üç ölçüm aşaması.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Hap, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const TURLER: { ifade: string; metin: string; x: number; renk: string }[] = [
  { ifade: "red kidney", metin: "RED KIDNEY", x: 280, renk: RENK.mercan },
  { ifade: "garbanzo", metin: "GARBANZO", x: 630, renk: RENK.altin },
  { ifade: "pinto", metin: "PINTO", x: 978, renk: "#8A5A3C" },
  { ifade: "black", metin: "BLACK", x: 1317, renk: RENK.murekkep },
  { ifade: "Great Northern", metin: "GREAT NORTHERN", x: 1652, renk: RENK.yesil },
];

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tLab = K(2, "food laboratory");
  const [sc, al] = pop(t, K(2, "no one"), 0.5);
  const a = eout(ilerle(t, tLab, 0.5));
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1860])}>
        {TURLER.map((o) => (
          <Etiket key={o.metin} t={t} bas={K(0, o.ifade)} capa={[o.x, 660]} konum={[o.x, 790]} metin={o.metin} renk={o.renk} boyut={26} />
        ))}
      </Kamera>
      <Baslik t={t} bas={K(0, "five")} bitis={tLab - 0.3} metin="FIVE BEAN TYPES" x={960} y={180} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "several brands")} bitis={tLab - 0.3} metin="several brands of each" x={960} y={250} hiza="orta" />
      <Baslik t={t} bas={tLab} metin="A LAB MEASUREMENT" x={960} y={180} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 960, top: 265, transform: `translate(-50%, 0) scale(${sc})`, opacity: al * a }}>
        <Hap metin="NO ONE HAD TO EAT ANYTHING" renk={RENK.altin} boyut={30} />
      </div>
      <AdimAkisi t={t} x={960} y={900} boyut={30} adimlar={[
        { bas: K(1, "as canned"), metin: "AS CANNED", renk: RENK.mercan },
        { bas: K(1, "after draining"), metin: "DRAINED", renk: RENK.altin },
        { bas: K(1, "after rinsing"), metin: "RINSED", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S08;
