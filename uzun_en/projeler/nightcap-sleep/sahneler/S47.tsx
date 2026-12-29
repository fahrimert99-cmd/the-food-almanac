// Sahne 47
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 14, 1850])}>
        <Etiket t={t} bas={K(1, "warm caffeine-free")} bitis={K(2, "Keep")} capa={[520, 540]} konum={[250, 300]} metin="CAFFEINE-FREE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "a book")} bitis={K(2, "Keep")} capa={[380, 900]} konum={[210, 660]} metin="A BOOK" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "warm bath")} bitis={K(2, "Keep")} capa={[1000, 440]} konum={[940, 190]} metin="WARM BATH" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "wind-down")} metin="WIND DOWN" x={1330} y={230} boyut={112} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1336, top: 310, height: 6, width: 220 * eout(ilerle(t, K(0, "routine"), 0.6)), background: RENK.altin }} />
      <Liste t={t} x={1336} y={370} aralik={94} boyut={38} isaret="onay" genislik={540} ogeler={[
        { bas: K(1, "warm caffeine-free"), metin: "Warm drink" },
        { bas: K(1, "quiet music"), metin: "Quiet music" },
        { bas: K(1, "a book"), metin: "A book" },
        { bas: K(1, "warm bath"), metin: "Warm bath" },
      ]} />
      <Not t={t} bas={K(1, "day is ending")} metin="Signals the day is ending" x={1336} y={745} boyut={32} genislik={540} />
      <Liste t={t} x={1336} y={820} boyut={36} isaret="nokta" genislik={560} ogeler={[
        { bas: K(2, "bedtime"), metin: "Steady sleep and wake", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S47;
