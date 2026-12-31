// Sahne 39 — denemedeki büyük değişim ile bir kutu fasulyeyi durulamak arasındaki fark.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYok = K(2, "Nobody");
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "very large")} capa={[1480, 470]} konum={[1110, 150]} metin="WHOLE DIET CHANGE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "Rinsing")} capa={[540, 560]} konum={[420, 870]} metin="RINSING ONE CAN" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "500")} bitis={tYok - 0.3} vurgu="≈ 500" not="mg a day, planned low week" x={340} y={130}
        genislik={420} />
      <Ikon t={t} bas={tYok} ad="soru" x={130} y={215} boyut={110} zemin={RENK.mercan} />
      <Baslik t={t} bas={tYok + 0.1} metin="RINSING ALONE:" x={220} y={165} boyut={72} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "lowers")} metin="NOT SHOWN TO LOWER PRESSURE" x={220} y={260} boyut={58} renk={RENK.mercan} />
    </>
  );
};

export default S39;
