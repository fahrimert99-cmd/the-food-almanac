// Sahne 58 — yeme penceresi: ılımlı kilo kaybı, tansiyonda uyuşmayan sonuçlar.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        {/* manşetteki sahte yazıyı manşet rengiyle ört */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <filter id="yama58" x="-60%" y="-150%" width="220%" height="400%"><feGaussianBlur stdDeviation="6" /></filter>
          </defs>
          <ellipse cx={461} cy={703} rx={108} ry={32} transform="rotate(44 461 703)" fill="#929db3" filter="url(#yama58)" />
          <ellipse cx={461} cy={703} rx={90} ry={22} transform="rotate(44 461 703)" fill="#929db3" />
        </svg>
        <Etiket t={t} bas={K(0, "eating window")} capa={[800, 330]} konum={[300, 260]} metin="EATING WINDOW" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(0, "blood pressure")} capa={[520, 620]} konum={[300, 450]} metin="BLOOD PRESSURE" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "modest weight loss") - 0.05} satirlar={["MODEST", "WEIGHT LOSS"]} x={1860} y={220} boyut={96} hiza="sag" />
      <Not t={t} bas={K(0, "at most")} metin="at most" x={1860} y={385} boyut={40} hiza="sag" />
      <Not t={t} bas={K(0, "did not agree")} metin="Trials did not agree" x={1860} y={470} boyut={34} hiza="sag" agirlik={800} renk={RENK.mercan} />
    </>
  );
};

export default S58;
