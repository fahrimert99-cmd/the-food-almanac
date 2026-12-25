// Sahne 2 — terazi: toz ile paralar; ortalama değişim küçük, parayı kim verdi.
import React from "react";
import { Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
      <Etiket t={t} bas={K(0, "average change")} capa={[590, 610]} konum={[300, 320]} metin="AVERAGE CHANGE" renk={RENK.yesil} boyut={32} />
      <Etiket t={t} bas={K(0, "modest")} capa={[470, 700]} konum={[320, 860]} metin="MODEST" renk={RENK.altin} boyut={32} />
      <Etiket t={t} bas={K(0, "who paid")} capa={[1400, 560]} konum={[1610, 320]} metin="WHO PAID?" renk={RENK.mercan} boyut={32} />
    </Kamera>
  );
};

export default S02;
