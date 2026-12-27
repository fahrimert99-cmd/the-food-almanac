// Sahne 46 — kim ödedi: üretici desteği, daha büyük bağımsız denemeler.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tDegil = c[2].bas;
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [60, 30, 1840], [20, 10, 1890])}>
        <Etiket t={t} bas={K(0, "who paid")} capa={[640, 690]} konum={[260, 910]} metin="WHO PAID?" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(1, "support")} bitis={tDegil - 0.1} metin="SUPPORT FROM" x={1420} y={130} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "growers")} bitis={tDegil - 0.1} metin="GROWERS OR MAKERS" x={1420} y={230} boyut={76} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(2, "not make them wrong")} metin="NOT NECESSARILY WRONG" x={1270} y={105} boyut={62} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "larger")} metin="LARGER," x={1270} y={185} boyut={68} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(2, "independent")} metin="INDEPENDENT TRIALS" x={1270} y={260} boyut={54} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={K(2, "would help")} ad="onay" x={1650} y={200} boyut={96} />
    </>
  );
};

export default S46;
