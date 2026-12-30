// Sahne 4: büyüteç; kanal adı, sonra "görünen yalnızca bir parçası".
import React from "react";
import { BaslikBlok, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 60, 1740])}>
        <Etiket t={t} bas={K(1, "fuzzy patch")} capa={[890, 450]} konum={[250, 640]} metin="FUZZY PATCH" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "you see")} capa={[1090, 330]} konum={[1570, 250]} metin="WHAT YOU SEE" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "The Food")} bitis={c[1].bas - 0.1} satirlar={["THE FOOD", MARKA.filigran.replace("THE FOOD ", "")]} x={60} y={170} boyut={100} />
      <BaslikBlok t={t} bas={K(1, "really is")} bitis={K(1, "only part") - 0.1} satirlar={["WHAT IS IT,", "REALLY?"]} x={60} y={170} boyut={100} />
      <BaslikBlok t={t} bas={K(1, "only part")} satirlar={["ONLY PART", "OF THE STORY"]} x={60} y={170} boyut={90}
        renkler={[RENK.mercan, RENK.mercan]} />
    </>
  );
};

export const ayar = { filigran: false };

export default S04;
