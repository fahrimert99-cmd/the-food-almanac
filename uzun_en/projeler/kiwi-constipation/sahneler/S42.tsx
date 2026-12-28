// Sahne 42 — takviye şişesi ve kivi kâsesi: ekstrakt sıklığı değiştirmedi.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b1 = K(1, "guideline's") - 0.3;
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 45, 1800])}>
        <Etiket t={t} bas={K(1, "kiwi extract")} capa={[470, 420]} konum={[460, 150]} metin="KIWI EXTRACT PILLS" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={K(2, "the fruit")} capa={[1360, 320]} konum={[1340, 150]} metin="THE FRUIT" renk={RENK.yesil} boyut={40} />
        <Ikon t={t} bas={K(1, "did not change")} ad="carpi" x={470} y={560} boyut={170} zemin={RENK.mercan} />
        <Ikon t={t} bas={K(2, "fruit")} ad="onay" x={1680} y={390} boyut={140} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Two more")} bitis={b1} metin="TWO MORE POINTS" x={960} y={110} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "how often")} bitis={K(2, "So for") - 0.3} metin="NO CHANGE IN HOW OFTEN" x={1140} y={65} boyut={66} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={K(2, "that goal")} metin="FOR THAT GOAL" x={960} y={65} boyut={66} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S42;
