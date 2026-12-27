// Sahne 8 — karışımlar, "lite salt" ve sodyumsuz olanlar; arkayı oku
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOku = K(3, "read the back");
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Etiket t={t} bas={K(1, "lite salt")} capa={[395, 470]} konum={[395, 225]} metin="LITE SALT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "real sodium")} capa={[395, 750]} konum={[395, 910]} metin="STILL HAS SODIUM" renk={RENK.mercan} boyut={28} />
        <Etiket t={t} bas={K(2, "sodium free")} capa={[1515, 470]} konum={[1515, 225]} metin="SODIUM FREE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "potassium chloride")} capa={[1515, 750]} konum={[1500, 910]} metin="MOSTLY POTASSIUM CHLORIDE" renk={RENK.yesil} boyut={28} />
      </Kamera>
      <Baslik t={t} bas={K(0, "blends")} bitis={K(3, "To know") - 0.2} metin="MOSTLY BLENDS" x={960} y={140} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(3, "which one")} bitis={tOku - 0.2} metin="WHICH ONE IS YOURS?" x={960} y={140} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tOku} metin="READ THE BACK" x={960} y={140} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S08;
