// Sahne 2: terazi; peynir LDL düşürücü yiyecek değil, neyin yerine geçtiği önemli.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "cheese")} capa={[500, 600]} konum={[230, 850]} metin="CHEESE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "replaces")} capa={[1360, 600]} konum={[1610, 870]} metin="INSTEAD OF WHAT?" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "not make")} satirlar={["NOT A", "CHOLESTEROL", "LOWERING FOOD"]} x={64} y={140} boyut={64}
        renkler={[RENK.mercan, RENK.lacivert, RENK.lacivert]} />
      <Ikon t={t} bas={K(0, "lowering")} ad="carpi" x={130} y={400} zemin={RENK.mercan} />
      <BaslikBlok t={t} bas={K(1, "depends")} satirlar={["IT DEPENDS ON", "THE SWAP"]} x={1856} y={190} boyut={64} hiza="sag" />
    </>
  );
};

export default S02;
