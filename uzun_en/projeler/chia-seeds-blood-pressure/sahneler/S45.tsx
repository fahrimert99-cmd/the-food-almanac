// Sahne 45 — ekleme değil, yer değiştirme.
import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const yer = K(1, "replace something");
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(1, "Chia")} capa={[610, 480]} konum={[230, 300]} metin="CHIA" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "sugary topping")} capa={[1460, 590]} konum={[1610, 880]} metin="SUGARY TOPPING" renk={RENK.mercan} />
        <Ikon t={t} bas={K(1, "instead of")} ad="carpi" x={1420} y={370} boyut={130} zemin={RENK.mercan} />
        <Ikon t={t} bas={yer} ad="onay" x={1070} y={330} boyut={120} />
      </Kamera>
      <Baslik t={t} bas={K(0, "count it")} metin="COUNT IT AS A SWAP" x={960} y={115} boyut={92} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 80, top: 640, opacity: eout(ilerle(t, K(1, "adds calories"), 0.4)) }}>
        <Hap metin="ADDS CALORIES" renk={RENK.altin} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 80, top: 750, opacity: eout(ilerle(t, K(1, "piling on"), 0.4)) }}>
        <Hap metin="DON'T PILE ON" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S45;
