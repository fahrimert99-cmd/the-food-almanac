// Sahne 58 — reçeteni kendin değiştirme; paketi randevuya götür.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [10, 5, 1900], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "prescription")} capa={[1150, 390]} konum={[1500, 250]} metin="MEDICINES" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "candy bag")} capa={[980, 465]} konum={[1550, 520]} metin="LICORICE CANDY" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "tea box")} capa={[890, 320]} konum={[500, 220]} metin="TEA BOX" renk={RENK.yesil} />
      </Kamera>
      <Ikon t={t} bas={K(0, "Never")} ad="carpi" x={130} y={370} zemin={RENK.mercan} />
      <BaslikBlok t={t} bas={K(0, "change")} satirlar={["DON'T CHANGE A", "PRESCRIPTION", "ON YOUR OWN"]} x={70} y={490} boyut={70} />
      <BaslikBlok t={t} bas={K(1, "appointment")} satirlar={["BRING IT", "AND ASK"]} x={1860} y={720} boyut={96} hiza="sag" />
    </>
  );
};

export default S58;
