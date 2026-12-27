import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Videonun iki sözü: kime yarar, ne kadar kalsiyum
const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "calcium")} capa={[720, 450]} konum={[280, 450]} metin="CALCIUM" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "who benefits")} metin="WHO BENEFITS?" x={530} y={160} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "how much")} metin="HOW MUCH?" x={1360} y={160} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S03;
