// Sahne 48: meyve suyu — küçük porsiyon, su, şekeri say.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1780])}>
        <Etiket t={t} bas={K(1, "water")} capa={[1400, 410]} konum={[1700, 640]} metin="WATER" renk={RENK.lacivert} />
      </Kamera>
      <VurguRozet t={t} bas={0} vurgu="3" x={135} y={130} genislik={130} boyut={90} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "juice")} metin="LIKE THE JUICE?" x={70} y={350} boyut={78} renk={RENK.lacivert} />
      <Liste t={t} x={70} y={450} aralik={96} boyut={40} genislik={640} isaret="onay" ogeler={[
        { bas: K(1, "portion small"), metin: "Small portion" },
        { bas: K(1, "add water"), metin: "Add water" },
        { bas: K(1, "count it"), metin: "Count the sugar" },
      ]} />
    </>
  );
};

export default S48;
