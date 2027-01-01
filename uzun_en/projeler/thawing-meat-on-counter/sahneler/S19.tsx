// Sahne 19 — yazarların sonucu: büyük parçalar özellikle riskli değil; küçükler daha sıcak/uzun çözülmesin.
import React from "react";
import { AltSis, Baslik, Etiket, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gecis = c[1].bas - 0.15;
  const aH = eout(ilerle(t, K(0, "authors"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [40, 25, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "large pieces")} capa={[600, 300]} konum={[230, 220]} metin="LARGE PIECES" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(1, "smaller portions")} capa={[990, 700]} konum={[1450, 890]} metin="SMALLER PORTIONS" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <AltSis a={0.5} />
      <div style={{ position: "absolute", left: 56, top: 52, opacity: aH, transform: `translateY(${(1 - aH) * -10}px)` }}>
        <Hap metin="THE AUTHORS' CONCLUSION" renk={RENK.altin} boyut={26} />
      </div>
      <div style={{ opacity: sol(t, gecis) }}>
        <Baslik t={t} bas={K(0, "not especially")} metin="NOT ESPECIALLY" x={1550} y={185} boyut={74} hiza="orta" renk={RENK.lacivert} />
        <Baslik t={t} bas={K(0, "hazardous")} metin="HAZARDOUS" x={1550} y={270} boyut={74} hiza="orta" renk={RENK.koyuYesil} />
        <Baslik t={t} bas={K(0, "under those")} metin="under those conditions" x={1550} y={345} boyut={32} hiza="orta" renk={RENK.lacivert}
          font="inter" agirlik={800} />
      </div>
      <Baslik t={t} bas={K(1, "advised against")} metin="ADVISED AGAINST" x={1550} y={185} boyut={70} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(1, "warmer")} metin="WARMER" x={1550} y={270} boyut={74} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "longer")} metin="OR LONGER" x={1550} y={355} boyut={74} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S19;
