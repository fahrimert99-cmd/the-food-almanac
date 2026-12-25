// Sahne 18 — büyük sayı ama yalnızca 270 vaka: temkin.
import React from "react";
import { Etiket, Hap, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "treat"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 50, 1760])}>
        <Etiket t={t} bas={K(0, "that group")} capa={[720, 700]} konum={[680, 340]} metin="YOGURT" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "big number")} vurgu="–40%" not="a big number" x={280} y={150} genislik={370} renk={RENK.gri} boyut={96} />
      <VurguRozet t={t} bas={K(0, "270")} vurgu="270" not="people developed diabetes" x={280} y={430} genislik={390} boyut={136} />
      <Ikon t={t} bas={K(0, "treat")} ad="uyari" x={280} y={760} zemin={RENK.altin} />
      <div style={{ position: "absolute", left: 280, top: 835, transform: "translateX(-50%)" }}>
        <div style={{ transform: `scale(${sc})`, opacity: al }}>
          <Hap metin="EXACT SIZE: CAUTION" renk={RENK.mercan} boyut={26} />
        </div>
      </div>
    </>
  );
};

export default S18;
