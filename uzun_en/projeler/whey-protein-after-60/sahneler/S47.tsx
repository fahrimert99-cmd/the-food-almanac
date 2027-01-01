// Sahne 47 — kapanış: kutuyu eczacıya göster, reçeteli ilacı bırakma.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const dur = K(0, "never stop");
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "the tub")} capa={[440, 520]} konum={[440, 880]} metin="YOUR TUB" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "prescribed medicine")} capa={[980, 670]} konum={[980, 880]} metin="PRESCRIBED MEDICINE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "supplement")} capa={[560, 420]} konum={[830, 460]} metin="SUPPLEMENT" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "show your pharmacist")} metin="SHOW YOUR PHARMACIST" x={1260} y={180} boyut={88} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={dur} metin="NEVER STOP A MEDICINE" x={1260} y={300} boyut={70} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={K(0, "make room")} metin="to make room for a supplement" x={1260} y={385} boyut={34} renk={RENK.lacivert} hiza="orta" font="inter" />
      <Ikon t={t} bas={dur + 0.2} ad="uyari" x={1760} y={420} zemin={RENK.mercan} />
    </>
  );
};

export default S47;
