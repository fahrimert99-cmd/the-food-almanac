// Sahne 2 — erkeklerde bağlantı yok; nedensellik kanıtlanmadı.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "cola")} capa={[720, 600]} konum={[300, 520]} metin="COLA" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "men")} metin="MEN:" x={70} y={170} boyut={76} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "no such")} metin="NO SUCH LINK" x={70} y={270} boyut={70} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(0, "could not")} ad="soru" x={1680} y={250} boyut={130} zemin={RENK.altin} />
      <Baslik t={t} bas={K(0, "prove")} metin="CAUSE NOT PROVEN" x={1860} y={390} boyut={60} renk={RENK.lacivert} hiza="sag" />
    </>
  );
};

export default S02;
