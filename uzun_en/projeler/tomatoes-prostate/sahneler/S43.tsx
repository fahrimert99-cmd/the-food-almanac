// Sahne 43 — alışkanlık 2: biraz sağlıklı yağ.
import React from "react";
import { ANTON, Baslik, Etiket, Ikon, Kamera, Not, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Two"), 0.45);
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 10, 1860])}>
        <Etiket t={t} bas={K(1, "tablespoon")} capa={[910, 310]} konum={[470, 190]} metin="1 TBSP OLIVE OIL" renk={RENK.altin} />
        <Parcaciklar t={t} bas={K(1, "in the pan")} kaynak={[960, 340]} hedef={[960, 700]} adet={22} yayilma={60} hedefYayilma={220} kavis={0} boyut={8} />
      </Kamera>
      <div style={{ position: "absolute", left: 100, top: 370, width: 100, height: 100, borderRadius: "50%", background: RENK.altin, color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 56, opacity: al, transform: `scale(${sc})` }}>2</div>
      <Baslik t={t} bas={K(1, "a little")} metin="A LITTLE" x={96} y={560} boyut={84} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "healthy fat")} metin="HEALTHY FAT" x={96} y={666} boyut={60} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "long way")} metin="goes a long way" x={100} y={730} boyut={38} />
      <Ikon t={t} bas={K(2, "no need")} ad="carpi" x={145} y={860} boyut={84} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(2, "drench")} metin="NO DRENCHING" x={200} y={860} boyut={40} renk={RENK.mercan} />
    </>
  );
};

export default S43;
